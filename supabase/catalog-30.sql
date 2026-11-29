-- Apply to an existing ReviewSync installation. Run the entire file.

begin;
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

alter table public.reviewsync_recommendations drop constraint if exists reviewsync_recommendations_product_id_check;
alter table public.reviewsync_recommendations add constraint reviewsync_recommendations_product_id_check check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30'));
alter table public.reviewsync_purchase_evidence drop constraint if exists reviewsync_purchase_evidence_product_id_check;
alter table public.reviewsync_purchase_evidence add constraint reviewsync_purchase_evidence_product_id_check check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30'));
alter table public.reviewsync_product_reviews drop constraint if exists reviewsync_product_reviews_product_id_check;
alter table public.reviewsync_product_reviews add constraint reviewsync_product_reviews_product_id_check check (product_id in ('p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30'));
commit;
