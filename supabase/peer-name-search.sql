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
