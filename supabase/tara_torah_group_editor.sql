grant select, insert, delete on public.tara_torah_highlight_groups_v1 to authenticated;
grant select, insert, update on public.tara_torah_group_recordings_v1 to authenticated;

alter policy tara_group_read on public.tara_torah_highlight_groups_v1 to anon, authenticated;
alter policy tara_group_audio_read on public.tara_torah_group_recordings_v1 to anon, authenticated;

create policy tara_group_editor_insert on public.tara_torah_highlight_groups_v1 for insert to authenticated
 with check ((select auth.uid()) = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87'::uuid);
create policy tara_group_editor_delete on public.tara_torah_highlight_groups_v1 for delete to authenticated
 using ((select auth.uid()) = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87'::uuid);

create policy tara_group_audio_editor_insert on public.tara_torah_group_recordings_v1 for insert to authenticated
 with check ((select auth.uid()) = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87'::uuid);
create policy tara_group_audio_editor_update on public.tara_torah_group_recordings_v1 for update to authenticated
 using ((select auth.uid()) = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87'::uuid)
 with check ((select auth.uid()) = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87'::uuid);

create policy tara_group_audio_object_editor on storage.objects for all to authenticated
 using (bucket_id = 'tara-torah-group-recordings-v1' and (select auth.uid()) = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87'::uuid)
 with check (bucket_id = 'tara-torah-group-recordings-v1' and (select auth.uid()) = 'bdfe3c81-3e96-4928-aa91-dc4ebabb7e87'::uuid);
