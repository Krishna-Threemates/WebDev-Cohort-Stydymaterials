# PostgreSQL and Redis Service

## Goal

Build an API that uses PostgreSQL as source of truth and Redis for speed or protection.

## Course Alignment

- PostgreSQL
- Redis
- REST APIs

## Requirements

- PostgreSQL-backed resource.
- Redis cache, session store, or rate limiter.
- Clear cache key naming.
- TTL and invalidation notes.
- Metrics or logs for cache hits and misses.

## Milestones

1. Choose resource and database schema.
2. Implement normal database flow.
3. Add Redis feature.
4. Test stale data and invalidation.
5. Document operational notes.

## Deliverables

- Source code.
- README with setup, run, and verification steps.
- Screenshots or terminal output for the main workflow.
- Short notes about decisions, tradeoffs, and known limitations.

## Evaluation Checklist

- [ ] PostgreSQL-backed resource.
- [ ] Redis cache, session store, or rate limiter.
- [ ] Clear cache key naming.
- [ ] TTL and invalidation notes.
- [ ] Metrics or logs for cache hits and misses.

## Stretch Ideas

- Add automated tests.
- Add accessibility or security review notes.
- Add deployment or Docker support.
- Add a short demo script for presentation.
