# Redis Core Study Material

## Big Picture

Redis stores data in memory, which makes it extremely fast. It is often used beside a database, not instead of one.

Choose the data type that matches the job. Strings are simple values, hashes model objects, lists preserve order, sets keep unique values, and sorted sets rank values by score.

Caching improves speed only when invalidation is handled carefully. Stale data bugs are common when cache rules are unclear.

TTL lets Redis automatically delete keys after a period of time. This is useful for sessions, OTP codes, rate limits, and temporary cache entries.

Production Redis needs memory limits, authentication, backups or persistence strategy, and monitoring for evictions and latency.

## Main Concepts

- In-memory data store basics
- Redis data types
- TTL and cache invalidation
- Cache-aside and write-through patterns
- Sessions, counters, and rate limiting
- Pub/sub, streams, and queues
- Persistence, eviction, security, and monitoring

## Practical Workflow

1. Identify slow or repeated reads.
2. Choose cache keys with a clear naming pattern.
3. Set TTL for temporary data.
4. Invalidate or update cache after writes.
5. Track hit rate, memory, evictions, and errors.
6. Keep source-of-truth data in the main database unless Redis is deliberately the primary store.

## Commands and Examples

```bash
redis-cli ping
SET user:1:name Gokul EX 60
GET user:1:name
HSET user:1 name Gokul role admin
HGETALL user:1
INCR api:user:1:count
TTL user:1:name
```

## Common Mistakes

- Using Redis as the only copy of critical data without planning persistence.
- Forgetting TTLs for temporary keys.
- Using inconsistent key names.
- Caching user-specific private data with shared keys.
- Ignoring memory eviction behavior.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
