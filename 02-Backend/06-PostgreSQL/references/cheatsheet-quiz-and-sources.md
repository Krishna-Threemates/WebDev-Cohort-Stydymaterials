# PostgreSQL Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
psql -U postgres
\l
\c app_db
\dt
CREATE DATABASE app_db;
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'a@example.com';
pg_dump app_db > backup.sql
```

## Quick Rules

- PostgreSQL is a relational database. It is excellent when data has relationships and correctness matters.
- Constraints protect data quality. Use NOT NULL, UNIQUE, CHECK, primary keys, and foreign keys to make invalid states hard to store.
- Indexes speed up reads but add write overhead. Create indexes for real query patterns, not every column.
- Transactions group multiple operations so they succeed or fail together. This protects data when a workflow touches more than one table.
- Schema migrations should be repeatable, reviewed, and tested before production.

## Interview and Revision Questions

1. Why use foreign keys?
2. What problem does an index solve?
3. What is a transaction?
4. When can indexes hurt performance?
5. Why should schema changes use migrations?

## Official and Trusted Sources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/current/)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- [PostgreSQL Indexes](https://www.postgresql.org/docs/current/indexes.html)
- [PostgreSQL Backup and Restore](https://www.postgresql.org/docs/current/backup.html)
