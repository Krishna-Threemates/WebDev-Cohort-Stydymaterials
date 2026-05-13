# Route53 Roadmap and Study Plan

## Goal

Manage DNS for applications using hosted zones, records, aliases, routing policies, TTLs, health checks, and domain registration basics.

## Topic Map

- DNS resolution and TTL
- Public and private hosted zones
- A, AAAA, CNAME, MX, TXT, NS, and alias records
- Route 53 routing policies
- Health checks and failover
- Domain registration and name servers
- DNS troubleshooting with dig and nslookup

## Study Plan

Day 1: DNS basics, domains, hosted zones, resolvers, and TTL.

Day 2: A, AAAA, CNAME, MX, TXT, NS, and alias records.

Day 3: Routing policies, weighted records, latency routing, and failover.

Day 4: Health checks, ACM validation, and app domain setup.

Day 5: Troubleshooting DNS propagation, dig/nslookup, and production checklist.

## Learning Order

1. Create or identify a hosted zone.
2. Point domain name servers to Route 53 if Route 53 hosts DNS.
3. Add records for app, API, email, and verification needs.
4. Use alias records for AWS resources when available.
5. Validate with dig or nslookup.
6. Document TTLs and ownership of important records.

## Mastery Checklist

- I can explain and use dns resolution and ttl.
- I can explain and use public and private hosted zones.
- I can explain and use a, aaaa, cname, mx, txt, ns, and alias records.
- I can explain and use route 53 routing policies.
- I can explain and use health checks and failover.
- I can explain and use domain registration and name servers.
- I can explain and use dns troubleshooting with dig and nslookup.

## Exit Project

Plan DNS for a full-stack app: root domain, www, api, email records, certificate validation, and a rollback plan for DNS changes.
