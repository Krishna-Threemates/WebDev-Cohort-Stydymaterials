# Redis Roadmap and Study Plan

## Goal

Use Redis for caching, sessions, rate limiting, queues, pub/sub, and fast data structures without losing sight of persistence and memory limits.

## Topic Map

- In-memory data store basics
- Redis data types
- TTL and cache invalidation
- Cache-aside and write-through patterns
- Sessions, counters, and rate limiting
- Pub/sub, streams, and queues
- Persistence, eviction, security, and monitoring

## Study Plan

Day 1: Redis server, CLI, keys, strings, hashes, lists, sets, and sorted sets.

Day 2: TTL, expiration, cache-aside, and invalidation.

Day 3: Sessions, rate limiting, counters, and distributed locks.

Day 4: Pub/sub, streams, queues, and background jobs.

Day 5: Persistence, eviction policies, security, and production monitoring.

## Learning Order

1. Identify slow or repeated reads.
2. Choose cache keys with a clear naming pattern.
3. Set TTL for temporary data.
4. Invalidate or update cache after writes.
5. Track hit rate, memory, evictions, and errors.
6. Keep source-of-truth data in the main database unless Redis is deliberately the primary store.

## Mastery Checklist

- I can explain and use in-memory data store basics.
- I can explain and use redis data types.
- I can explain and use ttl and cache invalidation.
- I can explain and use cache-aside and write-through patterns.
- I can explain and use sessions, counters, and rate limiting.
- I can explain and use pub/sub, streams, and queues.
- I can explain and use persistence, eviction, security, and monitoring.

## Exit Project

Add Redis to an API as a product cache and login rate limiter. Document cache keys, TTL choices, and invalidation rules.
