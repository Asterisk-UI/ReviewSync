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
