-- Explicitly deny all direct client operations; aggregate/recording functions run under their checked owner.
create policy "No direct analytics access" on lyr_private.app_usage_daily as restrictive for all to anon,authenticated using(false) with check(false);
create policy "No direct analytics config access" on lyr_private.app_usage_config as restrictive for all to anon,authenticated using(false) with check(false);
