begin;

create extension if not exists pgtap with schema extensions;

select plan(2);

select pass('local Postgres accepts pgTAP tests');
select has_schema('public', 'the public schema exists');

select * from finish();

rollback;
