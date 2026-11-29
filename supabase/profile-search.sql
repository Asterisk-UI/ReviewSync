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
