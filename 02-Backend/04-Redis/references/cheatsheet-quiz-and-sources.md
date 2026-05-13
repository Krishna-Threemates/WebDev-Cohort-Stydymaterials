# Redis Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
redis-cli ping
SET user:1:name Gokul EX 60
GET user:1:name
HSET user:1 name Gokul role admin
HGETALL user:1
INCR api:user:1:count
TTL user:1:name
```

## Quick Rules

- Redis stores data in memory, which makes it extremely fast. It is often used beside a database, not instead of one.
- Choose the data type that matches the job. Strings are simple values, hashes model objects, lists preserve order, sets keep unique values, and sorted sets rank values by score.
- Caching improves speed only when invalidation is handled carefully. Stale data bugs are common when cache rules are unclear.
- TTL lets Redis automatically delete keys after a period of time. This is useful for sessions, OTP codes, rate limits, and temporary cache entries.
- Production Redis needs memory limits, authentication, backups or persistence strategy, and monitoring for evictions and latency.

## Interview and Revision Questions

1. Why is Redis faster than disk-based databases for many reads?
2. What is cache invalidation?
3. What does TTL mean?
4. When would you use a sorted set?
5. What Redis metrics matter in production?

## Official and Trusted Sources

- [Redis Docs](https://redis.io/docs/latest/)
- [Redis Data Types](https://redis.io/docs/latest/develop/data-types/)
- [Redis Persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
- [node-redis Docs](https://github.com/redis/node-redis)
