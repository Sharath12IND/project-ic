create or replace function public.mask_identifier(value text, visible_count int default 4)
returns text
language plpgsql
immutable
as $$
declare
  clean text;
  visible text;
begin
  if value is null or btrim(value) = '' then
    return null;
  end if;

  clean := regexp_replace(value, '\\s+', '', 'g');

  if length(clean) <= visible_count then
    return repeat('*', length(clean));
  end if;

  visible := right(clean, visible_count);
  return repeat('*', length(clean) - visible_count) || visible;
end;
$$;

-- Mask legacy plain-text values inserted before API hardening.
update public.registrations
set
  aadhaar = public.mask_identifier(aadhaar),
  cin = public.mask_identifier(cin),
  form_data = (form_data - 'aadhaar' - 'cin' - 'transactionId')
where
  aadhaar is not null
  or cin is not null
  or form_data ?| array['aadhaar', 'cin', 'transactionId'];
