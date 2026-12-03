alter table public.tara_torah_highlight_groups_v1
 drop constraint tara_torah_highlight_groups_v1_verse_check;
alter table public.tara_torah_highlight_groups_v1
 add constraint tara_torah_highlight_groups_v1_verse_check check (verse between 1 and 18);
