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
