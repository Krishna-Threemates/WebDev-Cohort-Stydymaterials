# Route53 Core Study Material

## Big Picture

Route 53 is AWS managed DNS. A hosted zone contains records for a domain.

Alias records are AWS-specific records that can point to AWS resources such as load balancers, CloudFront distributions, and S3 website endpoints.

TTL controls how long resolvers cache DNS answers. Lower TTL helps changes propagate faster but can increase lookup traffic.

TXT records are commonly used for domain verification, SPF, DKIM, DMARC, and certificate validation.

DNS changes can take time because caches across the internet may still hold older answers.

## Main Concepts

- DNS resolution and TTL
- Public and private hosted zones
- A, AAAA, CNAME, MX, TXT, NS, and alias records
- Route 53 routing policies
- Health checks and failover
- Domain registration and name servers
- DNS troubleshooting with dig and nslookup

## Practical Workflow

1. Create or identify a hosted zone.
2. Point domain name servers to Route 53 if Route 53 hosts DNS.
3. Add records for app, API, email, and verification needs.
4. Use alias records for AWS resources when available.
5. Validate with dig or nslookup.
6. Document TTLs and ownership of important records.

## Commands and Examples

```bash
nslookup example.com
nslookup -type=mx example.com
dig example.com
dig TXT example.com
aws route53 list-hosted-zones
aws route53 list-resource-record-sets --hosted-zone-id ZONE_ID
```

## Common Mistakes

- Deleting NS records without understanding delegation.
- Using CNAME at the zone apex when an alias is required.
- Setting very high TTL before migrations.
- Mixing DNS hosting between providers accidentally.
- Changing email records without planning deliverability.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
