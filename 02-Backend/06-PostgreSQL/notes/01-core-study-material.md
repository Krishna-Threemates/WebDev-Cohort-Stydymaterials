# PostgreSQL Core Study Material

## Big Picture

PostgreSQL is a relational database. It is excellent when data has relationships and correctness matters.

Constraints protect data quality. Use NOT NULL, UNIQUE, CHECK, primary keys, and foreign keys to make invalid states hard to store.

Indexes speed up reads but add write overhead. Create indexes for real query patterns, not every column.

Transactions group multiple operations so they succeed or fail together. This protects data when a workflow touches more than one table.

Schema migrations should be repeatable, reviewed, and tested before production.

## Main Concepts

- Relational modeling and SQL basics
- Tables, constraints, primary keys, and foreign keys
- Joins, aggregation, grouping, and subqueries
- Indexes and EXPLAIN plans
- Transactions and isolation
- Migrations and schema changes
- Backups, roles, permissions, and performance

## Practical Workflow

1. Model entities and relationships before creating tables.
2. Write migrations for schema changes.
3. Add constraints before relying on app code alone.
4. Use EXPLAIN ANALYZE for slow queries.
5. Back up before risky changes.
6. Use separate database roles for app access and admin work.

## Commands and Examples

```bash
psql -U postgres
\l
\c app_db
\dt
CREATE DATABASE app_db;
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'a@example.com';
pg_dump app_db > backup.sql
```

## Common Mistakes

- Skipping constraints and trusting app code only.
- Using SELECT * in performance-sensitive paths.
- Adding indexes without checking query plans.
- Running destructive migrations without backups.
- Using an admin database user in the application.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
