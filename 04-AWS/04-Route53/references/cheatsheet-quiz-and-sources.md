# Route53 Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
nslookup example.com
nslookup -type=mx example.com
dig example.com
dig TXT example.com
aws route53 list-hosted-zones
aws route53 list-resource-record-sets --hosted-zone-id ZONE_ID
```

## Quick Rules

- Route 53 is AWS managed DNS. A hosted zone contains records for a domain.
- Alias records are AWS-specific records that can point to AWS resources such as load balancers, CloudFront distributions, and S3 website endpoints.
- TTL controls how long resolvers cache DNS answers. Lower TTL helps changes propagate faster but can increase lookup traffic.
- TXT records are commonly used for domain verification, SPF, DKIM, DMARC, and certificate validation.
- DNS changes can take time because caches across the internet may still hold older answers.

## Interview and Revision Questions

1. What is a hosted zone?
2. What is TTL?
3. When should you use an alias record?
4. What are MX and TXT records used for?
5. Why can DNS changes appear slow?

## Official and Trusted Sources

- [Route 53 Developer Guide](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/)
- [Route 53 Record Types](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html)
- [Route 53 Routing Policies](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html)
- [DNS Concepts](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html)
