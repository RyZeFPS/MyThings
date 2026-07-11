begin;

select plan(2);

select pass('local Postgres accepts pgTAP tests');
select has_schema('public', 'the public schema exists');

select * from finish();

rollback;
