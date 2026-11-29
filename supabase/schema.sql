-- Run in the ReviewSync Supabase project SQL editor.
begin;
create table if not exists public.reviewsync_account_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload) = 'object')
);
alter table public.reviewsync_account_state enable row level security;
revoke all on public.reviewsync_account_state from public, anon, authenticated;
grant select, insert, update on public.reviewsync_account_state to authenticated;
drop policy if exists reviewsync_own_account on public.reviewsync_account_state;
create policy reviewsync_own_account on public.reviewsync_account_state
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
commit;

begin;
create table if not exists public.reviewsync_orders (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  placed_at timestamptz not null default now(),
  recipient text not null,
  delivery_address text not null,
  items jsonb not null,
  subtotal numeric(12,2) not null check (subtotal > 0)
);
create index if not exists reviewsync_orders_buyer_date on public.reviewsync_orders(user_id, placed_at desc);
alter table public.reviewsync_orders enable row level security;
revoke all on public.reviewsync_orders from public, anon, authenticated;
grant select on public.reviewsync_orders to authenticated;
drop policy if exists reviewsync_own_orders on public.reviewsync_orders;
create policy reviewsync_own_orders on public.reviewsync_orders for select to authenticated using ((select auth.uid())=user_id);

create or replace function public.reviewsync_place_order(
  request_id uuid, order_lines jsonb, recipient_name text, address_text text, remove_from_cart boolean
) returns jsonb
language plpgsql security definer set search_path=''
as $function$
declare
  buyer uuid := auth.uid();
  created_order public.reviewsync_orders;
  priced_items jsonb;
  order_total numeric;
  matched_count int;
begin
  if buyer is null then raise exception 'Sign in to place an order'; end if;
  if request_id is null then raise exception 'Missing order reference'; end if;

  -- Serialize retry and cart updates for a buyer.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(buyer::text, 0));
  select * into created_order from public.reviewsync_orders where id=request_id and user_id=buyer;
  if found then return to_jsonb(created_order); end if;

  if recipient_name is null or char_length(trim(recipient_name)) not between 2 and 100
    or address_text is null or char_length(trim(address_text)) not between 8 and 300 then
    raise exception 'Enter a recipient name and complete delivery address';
  end if;
  if jsonb_typeof(order_lines) is distinct from 'array' then raise exception 'Select at least one item'; end if;
  if jsonb_array_length(order_lines) not between 1 and 20 then raise exception 'Select between one and twenty items'; end if;
  with lines as (
    select * from jsonb_to_recordset(order_lines) as l(product_id text, variant text, qty integer)
  ), catalog(product_id, title, variant, price) as (
    values
      ('p1','GlowRecipe Dew Drops','40ml Full Size',1299), ('p1','GlowRecipe Dew Drops','15ml Travel Mini',749), ('p1','GlowRecipe Dew Drops','80ml Value Refill',1949),
      ('p2','Sony WH-CH720N ANC','Matte Black',4899), ('p2','Sony WH-CH720N ANC','Navy Blue',4899), ('p2','Sony WH-CH720N ANC','Cloud White',5099),
      ('p3','NanoPress Portable Espresso','Matte Espresso Black',1699), ('p3','NanoPress Portable Espresso','Brushed Silver + Case',2049),
      ('p4','University Series Books','Chasing in the Wild',139), ('p4','University Series Books','Safe Skies, Archer',139), ('p4','University Series Books','The Rain in España',149), ('p4','University Series Books','Complete 3-Book Set',399),
      ('p5','Weekender Fleece Hoodie','Standard',799), ('p6','Trail Insulated Bottle','Standard',449),
      ('p7','Halo Rechargeable Desk Lamp','Standard',699), ('p8','Pocket USB-C Power Bank','Standard',999),
      ('p9','Cloud Buds Wireless Earbuds','Standard',1099), ('p10','Everyday Canvas Tote','Standard',349),
      ('p11','Studio Grip Yoga Mat','Standard',649), ('p12','Metro Foldable Umbrella','Standard',479),
      ('p13','Brew At Home Glass Pitcher','Standard',599), ('p14','Studio 68 Mechanical Keyboard','Standard',1899),
      ('p15','Mint Clear Phone Case','Standard',289),
      ('p16','Compact USB-C Wall Charger','Standard',549),
      ('p17','Pocket Bluetooth Speaker','Standard',849),
      ('p18','Felt Laptop Sleeve 13 inch','Standard',459),
      ('p19','Tinted Rose Lip Balm','Standard',249),
      ('p20','Daily Sun Gel SPF 50','Standard',459),
      ('p21','Gentle Daily Face Wash','Standard',329),
      ('p22','Matte Claw Clip','Standard',129),
      ('p23','Bamboo Spice Rack Set','Standard',699),
      ('p24','Digital Kitchen Scale','Standard',499),
      ('p25','Terracotta Enamel Mug','Standard',279),
      ('p26','Compact Digital Alarm Clock','Standard',589),
      ('p27','Compact Running Belt','Standard',359),
      ('p28','Resistance Band Set','Standard',399),
      ('p29','Everyday Canvas Bucket Hat','Standard',349),
      ('p30','Travel Packing Cube Set','Standard',599)
  )
  select jsonb_agg(jsonb_build_object('product_id',c.product_id,'title',c.title,'variant',c.variant,'qty',l.qty,'unit_price',c.price) order by c.product_id,c.variant),
         sum(l.qty*c.price), count(distinct (c.product_id,c.variant))
    into priced_items, order_total, matched_count
    from lines l join catalog c using(product_id,variant)
    where l.qty between 1 and 20;
  if matched_count <> jsonb_array_length(order_lines) then raise exception 'One or more items are invalid or exceed the order limit'; end if;

  insert into public.reviewsync_orders(id,user_id,recipient,delivery_address,items,subtotal)
    values(request_id,buyer,trim(recipient_name),trim(address_text),priced_items,order_total)
    returning * into created_order;

  update public.reviewsync_account_state a
    set payload=jsonb_set(a.payload,'{cartItems}',coalesce((
      select jsonb_agg(case when l.qty is null then entry
        else jsonb_set(entry,'{qty}',to_jsonb((entry->>'qty')::integer-l.qty)) end)
      from jsonb_array_elements(coalesce(a.payload->'cartItems','[]'::jsonb)) as cart(entry)
      left join jsonb_to_recordset(priced_items) as l(product_id text,variant text,qty integer)
        on entry->>'productId'=l.product_id and entry->>'variant'=l.variant
      where l.qty is null or (entry->>'qty')::integer > l.qty
    ),'[]'::jsonb),true)
    where remove_from_cart is true and a.user_id=buyer;
  return to_jsonb(created_order);
end;
$function$;
revoke all on function public.reviewsync_place_order(uuid,jsonb,text,text,boolean) from public, anon;
grant execute on function public.reviewsync_place_order(uuid,jsonb,text,text,boolean) to authenticated;
commit;



begin;
create table if not exists public.reviewsync_connections (
  id uuid primary key default gen_random_uuid(),
  sender uuid not null references auth.users(id) on delete cascade,
  recipient uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined')),
  updated_at timestamptz not null default now(),
  check (sender <> recipient)
);
create unique index if not exists reviewsync_connection_pair on public.reviewsync_connections
  ((least(sender,recipient)), (greatest(sender,recipient)));
create table if not exists public.reviewsync_recommendations (
  id uuid primary key default gen_random_uuid(),
  sender uuid not null references auth.users(id) on delete cascade,
  recipient uuid not null references auth.users(id) on delete cascade,
  product_id text not null check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30')),
  note text not null check (char_length(note) between 1 and 600),
  created_at timestamptz not null default now()
);
alter table public.reviewsync_connections enable row level security;
alter table public.reviewsync_recommendations enable row level security;
revoke all on public.reviewsync_connections, public.reviewsync_recommendations from public, anon, authenticated;

create or replace function public.reviewsync_send_invite(email_text text)
returns void language plpgsql security definer set search_path='' as $fn$
declare me uuid := auth.uid(); peer uuid;
begin
  if me is null then raise exception 'Sign in to send an invitation'; end if;
  select id into peer from auth.users
  where lower(email)=lower(trim(email_text)) and email_confirmed_at is not null limit 1;
  if peer is null then raise exception 'Ask your friend to create and confirm a ReviewSync account first'; end if;
  if me=peer then raise exception 'Enter your friend’s email address'; end if;
  insert into public.reviewsync_connections(sender,recipient) values(me,peer)
  on conflict ((least(sender,recipient)),(greatest(sender,recipient))) do nothing;
  if not found then
    raise exception 'A connection or invitation already exists. Check your Inbox.';
  end if;
end;
$fn$;

create or replace function public.reviewsync_respond_invite(invite_id uuid, accept_invite boolean)
returns void language plpgsql security definer set search_path='' as $fn$
begin
  if auth.uid() is null or accept_invite is null then raise exception 'Sign in to respond'; end if;
  update public.reviewsync_connections set
    status=case when accept_invite then 'accepted' else 'declined' end, updated_at=now()
  where id=invite_id and recipient=auth.uid() and status='pending';
  if not found then raise exception 'This invitation is no longer pending'; end if;
end;
$fn$;

create or replace function public.reviewsync_peer_feed()
returns jsonb language sql stable security definer set search_path='' as $fn$
  select jsonb_build_object(
    'connections',coalesce((
      select jsonb_agg(jsonb_build_object('id',c.id,'peer_id',u.id,'name',coalesce(nullif(left(u.raw_user_meta_data->>'display_name',80),''),'ReviewSync member'),'status',c.status,'incoming',c.recipient=auth.uid()) order by c.updated_at desc)
      from public.reviewsync_connections c
      join auth.users u on u.id=case when c.sender=auth.uid() then c.recipient else c.sender end
      where auth.uid() in(c.sender,c.recipient)
    ),'[]'::jsonb),
    'recommendations',coalesce((
      select jsonb_agg(to_jsonb(recent) order by recent.created_at desc) from (
        select r.id,r.product_id,r.note,r.created_at,coalesce(nullif(left(u.raw_user_meta_data->>'display_name',80),''),'ReviewSync member') as sender_name
        from public.reviewsync_recommendations r join auth.users u on u.id=r.sender
        where r.recipient=auth.uid() order by r.created_at desc limit 100
      ) recent
    ),'[]'::jsonb)
  );
$fn$;

create or replace function public.reviewsync_share_product(peer_id uuid, item_id text, message_text text)
returns void language plpgsql security definer set search_path='' as $fn$
declare me uuid := auth.uid();
begin
  if me is null or not exists(
    select 1 from public.reviewsync_connections
    where status='accepted' and least(sender,recipient)=least(me,peer_id) and greatest(sender,recipient)=greatest(me,peer_id)
  ) then raise exception 'Connect with this person in PeerCircle before sharing'; end if;
  if char_length(coalesce(trim(message_text),'')) not between 1 and 600 then raise exception 'Write a recommendation between 1 and 600 characters'; end if;
  insert into public.reviewsync_recommendations(sender,recipient,product_id,note)
    values(me,peer_id,item_id,trim(message_text));
end;
$fn$;

revoke all on function public.reviewsync_send_invite(text), public.reviewsync_respond_invite(uuid,boolean), public.reviewsync_peer_feed(), public.reviewsync_share_product(uuid,text,text) from public, anon;
grant execute on function public.reviewsync_send_invite(text), public.reviewsync_respond_invite(uuid,boolean), public.reviewsync_peer_feed(), public.reviewsync_share_product(uuid,text,text) to authenticated;
commit;


begin;
-- Trusted purchase data comes from an authorized seller integration.
-- Each fulfilled line is matched server-side to the authenticated ReviewSync buyer.
create table if not exists public.reviewsync_purchase_evidence (
  source text not null check (source in ('tiktok_shop','connected_merchant')),
  source_line_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30')),
  fulfilled_at timestamptz not null,
  revoked_at timestamptz,
  primary key(source,source_line_id)
);
create index if not exists reviewsync_purchase_buyer_item on public.reviewsync_purchase_evidence(user_id,product_id);
alter table public.reviewsync_purchase_evidence enable row level security;
revoke all on public.reviewsync_purchase_evidence from public, anon, authenticated;
grant select,insert,update,delete on public.reviewsync_purchase_evidence to service_role;

create table if not exists public.reviewsync_product_reviews (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30')),
  rating integer not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 1500),
  strength text check (strength in ('Quality','Value','Fit and usability','Packaging','Delivery','Durability')),
  weakness text check (weakness in ('Quality','Value','Fit and usability','Packaging','Delivery','Durability')),
  photo text check (photo is null or (char_length(photo)<=170000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$')),
  updated_at timestamptz not null default now(),
  primary key(user_id,product_id)
);
create index if not exists reviewsync_review_product_date on public.reviewsync_product_reviews(product_id,updated_at desc);
alter table public.reviewsync_product_reviews enable row level security;
revoke all on public.reviewsync_product_reviews from public, anon, authenticated;

create or replace function public.reviewsync_save_review(
  item_id text, stars integer, review_body text, strength_topic text, weakness_topic text, review_photo text
) returns void language plpgsql security definer set search_path='' as $fn$
begin
  if auth.uid() is null then raise exception 'Sign in to write a review'; end if;
  insert into public.reviewsync_product_reviews(user_id,product_id,rating,body,strength,weakness,photo)
    values(auth.uid(),item_id,stars,trim(review_body),nullif(strength_topic,''),nullif(weakness_topic,''),review_photo)
  on conflict(user_id,product_id) do update
    set rating=excluded.rating, body=excluded.body, strength=excluded.strength,
      weakness=excluded.weakness, photo=excluded.photo, updated_at=now();
end;
$fn$;

create or replace function public.reviewsync_product_review_feed(item_id text)
returns jsonb language sql stable security definer set search_path='' as $fn$
  with reviews as (
    select r.rating,r.body,r.strength,r.weakness,r.photo,r.updated_at,r.user_id=auth.uid() as own,
      coalesce(nullif(left(u.raw_user_meta_data->>'display_name',80),''),'ReviewSync member') as author,
      exists(select 1 from public.reviewsync_connections c
        where c.status='accepted'
        and least(c.sender,c.recipient)=least(auth.uid(),r.user_id)
        and greatest(c.sender,c.recipient)=greatest(auth.uid(),r.user_id)) as peer,
      (select e.source from public.reviewsync_purchase_evidence e
        where e.user_id=r.user_id and e.product_id=r.product_id and e.revoked_at is null
        and e.fulfilled_at<=now() order by (e.source='tiktok_shop') desc,e.fulfilled_at desc limit 1) as verified_source
    from public.reviewsync_product_reviews r join auth.users u on u.id=r.user_id
    where r.product_id=item_id and auth.uid() is not null
  )
  select jsonb_build_object(
    'reviews',coalesce((
      select jsonb_agg(to_jsonb(list)) from (
        select * from reviews order by own desc,(verified_source is not null) desc,peer desc,updated_at desc limit 24
      ) list
    ),'[]'::jsonb),
    'stats',coalesce((
      select jsonb_agg(to_jsonb(summary)) from (
        select peer,(verified_source is not null) as verified,count(*) as total,sum(rating) as points
        from reviews where not own group by peer,(verified_source is not null)
      ) summary
    ),'[]'::jsonb),
    'topics',coalesce((
      select jsonb_agg(to_jsonb(summary)) from (
        select t.topic,t.kind,r.peer,(r.verified_source is not null) as verified,count(*) as total
        from reviews r cross join lateral(values(r.strength,'strength'),(r.weakness,'weakness')) t(topic,kind)
        where t.topic is not null and not r.own group by t.topic,t.kind,r.peer,(r.verified_source is not null)
      ) summary
    ),'[]'::jsonb)
  );
$fn$;

revoke all on function public.reviewsync_save_review(text,integer,text,text,text,text), public.reviewsync_product_review_feed(text) from public, anon;
grant execute on function public.reviewsync_save_review(text,integer,text,text,text,text), public.reviewsync_product_review_feed(text) to authenticated;
commit;



begin;
create table if not exists public.reviewsync_messages (
  id uuid primary key,
  sender uuid not null references auth.users(id) on delete cascade,
  recipient uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  sent_at timestamptz not null default now(),
  check (sender <> recipient)
);
create index if not exists reviewsync_messages_pair_date
  on public.reviewsync_messages ((least(sender,recipient)), (greatest(sender,recipient)), sent_at desc, id desc);
alter table public.reviewsync_messages enable row level security;
revoke all on public.reviewsync_messages from public, anon, authenticated;

create or replace function public.reviewsync_send_message(message_id uuid, peer_id uuid, message_text text)
returns void language plpgsql security definer set search_path='' as $fn$
declare me uuid := auth.uid();
begin
  if me is null or not exists(
    select 1 from public.reviewsync_connections c
    where c.status='accepted' and least(c.sender,c.recipient)=least(me,peer_id)
      and greatest(c.sender,c.recipient)=greatest(me,peer_id)
  ) then raise exception 'Connect in PeerCircle before sending a message'; end if;
  if char_length(coalesce(trim(message_text),'')) not between 1 and 2000 then
    raise exception 'Write a message between 1 and 2,000 characters';
  end if;
  insert into public.reviewsync_messages(id,sender,recipient,body)
    values(message_id,me,peer_id,trim(message_text))
    on conflict(id) do nothing;
  if not found and not exists(select 1 from public.reviewsync_messages m
    where m.id=message_id and m.sender=me and m.recipient=peer_id and m.body=trim(message_text))
  then raise exception 'This message could not be retried'; end if;
end;
$fn$;

create or replace function public.reviewsync_chat_thread(peer_id uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $fn$
declare me uuid := auth.uid();
begin
  if me is null or not exists(
    select 1 from public.reviewsync_connections c
    where c.status='accepted' and least(c.sender,c.recipient)=least(me,peer_id)
      and greatest(c.sender,c.recipient)=greatest(me,peer_id)
  ) then raise exception 'Connect in PeerCircle to open this chat'; end if;
  return coalesce((
    select jsonb_agg(to_jsonb(recent) order by recent.sent_at, recent.id) from (
      select m.id,m.body,m.sent_at,m.sender=me as mine
      from public.reviewsync_messages m
      where least(m.sender,m.recipient)=least(me,peer_id) and greatest(m.sender,m.recipient)=greatest(me,peer_id)
      order by m.sent_at desc,m.id desc limit 100
    ) recent
  ),'[]'::jsonb);
end;
$fn$;

create or replace function public.reviewsync_chat_list()
returns jsonb language sql stable security definer set search_path='' as $fn$
  with contacts as (
    select case when c.sender=auth.uid() then c.recipient else c.sender end peer_id
    from public.reviewsync_connections c
    where c.status='accepted' and auth.uid() in(c.sender,c.recipient)
  )
  select coalesce(jsonb_agg(to_jsonb(chat) order by chat.sent_at desc nulls last,chat.name),'[]'::jsonb)
  from (
    select c.peer_id,coalesce(nullif(left(u.raw_user_meta_data->>'display_name',80),''),'ReviewSync member') as name,
      recent.body, recent.sent_at
    from contacts c join auth.users u on u.id=c.peer_id
    left join lateral (
      select left(m.body,100) as body,m.sent_at
      from public.reviewsync_messages m
      where least(m.sender,m.recipient)=least(auth.uid(),c.peer_id)
        and greatest(m.sender,m.recipient)=greatest(auth.uid(),c.peer_id)
      order by m.sent_at desc,m.id desc limit 1
    ) recent on true
  ) chat;
$fn$;
revoke all on function public.reviewsync_send_message(uuid,uuid,text),public.reviewsync_chat_thread(uuid),public.reviewsync_chat_list() from public,anon;
grant execute on function public.reviewsync_send_message(uuid,uuid,text),public.reviewsync_chat_thread(uuid),public.reviewsync_chat_list() to authenticated;
commit;

begin;
-- Extend existing installations, where CREATE TABLE IF NOT EXISTS skipped the new checks.
alter table public.reviewsync_recommendations drop constraint if exists reviewsync_recommendations_product_id_check;
alter table public.reviewsync_recommendations add constraint reviewsync_recommendations_product_id_check check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30'));
alter table public.reviewsync_purchase_evidence drop constraint if exists reviewsync_purchase_evidence_product_id_check;
alter table public.reviewsync_purchase_evidence add constraint reviewsync_purchase_evidence_product_id_check check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30'));
alter table public.reviewsync_product_reviews drop constraint if exists reviewsync_product_reviews_product_id_check;
alter table public.reviewsync_product_reviews add constraint reviewsync_product_reviews_product_id_check check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30'));
commit;
begin;

create or replace function public.reviewsync_find_members(search_text text)
returns table(member_id uuid, display_name text)
language sql stable security definer set search_path='' as $fn$
  with query as (
    select lower(regexp_replace(trim(search_text), '\s+', ' ', 'g')) as term
  )
  select u.id, trim(left(u.raw_user_meta_data->>'display_name',80))
  from auth.users u cross join query q
  where auth.uid() is not null
    and u.id<>auth.uid()
    and u.email_confirmed_at is not null
    and char_length(q.term) between 3 and 80
    and strpos(lower(regexp_replace(trim(left(u.raw_user_meta_data->>'display_name',80)), '\s+', ' ', 'g')), q.term)>0
  order by (lower(regexp_replace(trim(left(u.raw_user_meta_data->>'display_name',80)), '\s+', ' ', 'g'))=q.term) desc,
           lower(trim(left(u.raw_user_meta_data->>'display_name',80))),u.id
  limit 12;
$fn$;

create or replace function public.reviewsync_invite_member(member_id uuid)
returns void language plpgsql security definer set search_path='' as $fn$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Sign in to send an invitation'; end if;
  if member_id is null or member_id=me or not exists(
    select 1 from auth.users u where u.id=member_id and u.email_confirmed_at is not null
  ) then raise exception 'Choose an available ReviewSync member'; end if;
  insert into public.reviewsync_connections(sender,recipient) values(me,member_id)
  on conflict ((least(sender,recipient)),(greatest(sender,recipient))) do nothing;
  if not found then
    raise exception 'A connection or invitation already exists. Check your Inbox.';
  end if;
end;
$fn$;

revoke all on function public.reviewsync_find_members(text),public.reviewsync_invite_member(uuid) from public,anon;
grant execute on function public.reviewsync_find_members(text),public.reviewsync_invite_member(uuid) to authenticated;
commit;
begin;
alter table public.reviewsync_connections drop constraint if exists reviewsync_connections_status_check;
alter table public.reviewsync_connections add constraint reviewsync_connections_status_check
  check (status in ('pending','accepted','declined','following'));

create or replace function public.reviewsync_follow_member(member_id uuid, follow_enabled boolean)
returns void language plpgsql security definer set search_path='' as $fn$
declare me uuid := auth.uid(); pair public.reviewsync_connections;
begin
  if me is null then raise exception 'Sign in to follow someone'; end if;
  if member_id is null or member_id=me or follow_enabled is null or not exists(
    select 1 from auth.users u where u.id=member_id and u.email_confirmed_at is not null
  ) then raise exception 'Choose an available ReviewSync member'; end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(
    least(me,member_id)::text || greatest(me,member_id)::text, 0));
  select * into pair from public.reviewsync_connections c
    where least(c.sender,c.recipient)=least(me,member_id)
      and greatest(c.sender,c.recipient)=greatest(me,member_id);

  if follow_enabled then
    if pair.id is null then
      insert into public.reviewsync_connections(sender,recipient,status) values(me,member_id,'following');
    elsif pair.status='following' and pair.sender=member_id then
      update public.reviewsync_connections set status='accepted',updated_at=now() where id=pair.id;
    elsif pair.status in ('pending','declined') then
      update public.reviewsync_connections set sender=me,recipient=member_id,status='following',updated_at=now() where id=pair.id;
    end if;
  elsif pair.status='accepted' then
    update public.reviewsync_connections set sender=member_id,recipient=me,status='following',updated_at=now() where id=pair.id;
  elsif pair.status='following' and pair.sender=me then
    update public.reviewsync_connections set status='declined',updated_at=now() where id=pair.id;
  end if;
end;
$fn$;

revoke all on function public.reviewsync_follow_member(uuid,boolean) from public,anon;
grant execute on function public.reviewsync_follow_member(uuid,boolean) to authenticated;
revoke execute on function public.reviewsync_send_invite(text),public.reviewsync_respond_invite(uuid,boolean),public.reviewsync_invite_member(uuid) from authenticated;
commit;

begin;
create or replace function public.reviewsync_mutual_recommendations()
returns table(product_id text, review_count bigint, average_rating numeric, reviewer_name text, review_excerpt text)
language sql stable security definer set search_path='' as $fn$
  with mutuals as (
    select case when c.sender=auth.uid() then c.recipient else c.sender end as member_id
    from public.reviewsync_connections c
    where c.status='accepted' and auth.uid() in(c.sender,c.recipient)
  ), reviews as (
    select r.product_id,r.rating,r.body,r.updated_at,r.user_id,
      coalesce(nullif(trim(left(u.raw_user_meta_data->>'display_name',80)),''),'A mutual') as name
    from public.reviewsync_product_reviews r
    join mutuals m on m.member_id=r.user_id
    join auth.users u on u.id=r.user_id
  ), totals as (
    select r.product_id,count(*) as review_count,round(avg(r.rating),1) as average_rating,
      count(*) filter(where r.rating>=4) as positive_count,max(r.updated_at) as newest
    from reviews r group by r.product_id
    having avg(r.rating)>=4
  ), featured as (
    select distinct on (r.product_id) r.product_id,r.name,left(r.body,150) as excerpt
    from reviews r where r.rating>=4
    order by r.product_id,r.updated_at desc,r.user_id
  )
  select t.product_id,t.review_count,t.average_rating,f.name,f.excerpt
  from totals t join featured f using(product_id)
  order by t.positive_count desc,t.average_rating desc,t.newest desc,t.product_id
  limit 24;
$fn$;
revoke all on function public.reviewsync_mutual_recommendations() from public,anon;
grant execute on function public.reviewsync_mutual_recommendations() to authenticated;
commit;

begin;
create table if not exists public.reviewsync_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  handle text not null unique check (handle ~ '^[a-z0-9_]{3,24}$')
);
alter table public.reviewsync_profiles enable row level security;
revoke all on public.reviewsync_profiles from public,anon,authenticated;

create or replace function public.reviewsync_save_profile(full_name text, requested_handle text)
returns text language plpgsql security definer set search_path='' as $fn$
declare me uuid := auth.uid(); clean_name text := trim(full_name);
  clean_handle text := lower(regexp_replace(trim(requested_handle),'^@',''));
begin
  if me is null then raise exception 'Sign in to edit your profile'; end if;
  if clean_name is null or char_length(clean_name) not between 2 and 80 then raise exception 'Enter a name between 2 and 80 characters'; end if;
  if clean_handle is null or clean_handle !~ '^[a-z0-9_]{3,24}$' then raise exception 'Use 3 to 24 letters, numbers, or underscores after @'; end if;
  begin
    insert into public.reviewsync_profiles(user_id,handle) values(me,clean_handle)
    on conflict(user_id) do update set handle=excluded.handle;
  exception when unique_violation then
    raise exception 'This handle is already taken. Choose another.';
  end;
  update auth.users set raw_user_meta_data=coalesce(raw_user_meta_data,'{}'::jsonb)||jsonb_build_object('display_name',clean_name)
  where id=me;
  return '@'||clean_handle;
end;
$fn$;

create or replace function public.reviewsync_my_handle()
returns text language sql stable security definer set search_path='' as $fn$
  select '@'||handle from public.reviewsync_profiles where user_id=auth.uid();
$fn$;

create or replace function public.reviewsync_search_profiles(search_text text)
returns table(member_id uuid, display_name text, handle text)
language sql stable security definer set search_path='' as $fn$
  with query as (
    select lower(regexp_replace(trim(search_text), '\s+', ' ', 'g')) as term
  )
  select u.id, coalesce(nullif(trim(left(u.raw_user_meta_data->>'display_name',80)),''),'ReviewSync member'),
    case when p.handle is not null then '@'||p.handle end
  from auth.users u cross join query q
  left join public.reviewsync_profiles p on p.user_id=u.id
  where auth.uid() is not null and u.id<>auth.uid() and u.email_confirmed_at is not null
    and char_length(q.term) between 3 and 80
    and (strpos(lower(regexp_replace(trim(left(u.raw_user_meta_data->>'display_name',80)), '\s+', ' ', 'g')),q.term)>0
      or (p.handle is not null and strpos('@'||p.handle,q.term)>0))
  order by coalesce('@'||p.handle=q.term,false) desc,
    coalesce(lower(trim(left(u.raw_user_meta_data->>'display_name',80)))=q.term,false) desc,u.id
  limit 12;
$fn$;

revoke all on function public.reviewsync_save_profile(text,text),public.reviewsync_my_handle(),public.reviewsync_search_profiles(text) from public,anon;
grant execute on function public.reviewsync_save_profile(text,text),public.reviewsync_my_handle(),public.reviewsync_search_profiles(text) to authenticated;
commit;
