alter table public.tara_torah_highlight_groups_v1
 drop constraint tara_torah_highlight_groups_v1_passage_key_check;
alter table public.tara_torah_highlight_groups_v1
 add constraint tara_torah_highlight_groups_v1_passage_key_check
 check (passage_key = 'exodus-8-1-15' or (passage_key = 'ezekiel-28-25-29-1' and verse between 1 and 3));
