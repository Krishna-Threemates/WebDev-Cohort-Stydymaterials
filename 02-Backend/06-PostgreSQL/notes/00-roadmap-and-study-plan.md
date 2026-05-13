# PostgreSQL Roadmap and Study Plan

## Goal

Design relational schemas, write SQL, protect data integrity, tune common queries, and operate PostgreSQL safely for backend apps.

## Topic Map

- Relational modeling and SQL basics
- Tables, constraints, primary keys, and foreign keys
- Joins, aggregation, grouping, and subqueries
- Indexes and EXPLAIN plans
- Transactions and isolation
- Migrations and schema changes
- Backups, roles, permissions, and performance

## Study Plan

Day 1: Databases, tables, rows, columns, data types, and psql.

Day 2: SELECT, INSERT, UPDATE, DELETE, WHERE, ORDER BY, and LIMIT.

Day 3: Primary keys, foreign keys, constraints, joins, and normalization.

Day 4: Indexes, transactions, isolation, migrations, and query plans.

Day 5: Users, backups, restores, performance basics, and app integration.

## Learning Order

1. Model entities and relationships before creating tables.
2. Write migrations for schema changes.
3. Add constraints before relying on app code alone.
4. Use EXPLAIN ANALYZE for slow queries.
5. Back up before risky changes.
6. Use separate database roles for app access and admin work.

## Mastery Checklist

- I can explain and use relational modeling and sql basics.
- I can explain and use tables, constraints, primary keys, and foreign keys.
- I can explain and use joins, aggregation, grouping, and subqueries.
- I can explain and use indexes and explain plans.
- I can explain and use transactions and isolation.
- I can explain and use migrations and schema changes.
- I can explain and use backups, roles, permissions, and performance.

## Exit Project

Build the database layer for a task manager API with migrations, seed data, joins, indexes, and backup instructions.
