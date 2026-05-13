# Redis Practice Labs

## Lab 1: Guided Practice

1. Run Redis locally or with Docker.
2. Cache a user profile response for 60 seconds.
3. Add rate limiting using INCR and EXPIRE.
4. Store a login session with a TTL.
5. Log cache hits and misses to understand behavior.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Using Redis as the only copy of critical data without planning persistence.
- Forgetting TTLs for temporary keys.
- Using inconsistent key names.
- Caching user-specific private data with shared keys.
- Ignoring memory eviction behavior.

## Final Project

Add Redis to an API as a product cache and login rate limiter. Document cache keys, TTL choices, and invalidation rules.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
