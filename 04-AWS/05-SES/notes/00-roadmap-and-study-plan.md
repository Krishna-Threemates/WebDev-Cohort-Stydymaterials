# SES Roadmap and Study Plan

## Goal

Send application email safely with verified identities, sandbox awareness, DKIM/SPF/DMARC, templates, bounce handling, and reputation monitoring.

## Topic Map

- SES sandbox and production access
- Email and domain identities
- DKIM, SPF, DMARC, and DNS records
- SMTP credentials vs AWS SDK sending
- Templates and transactional email
- Bounces, complaints, suppression, and reputation
- IAM permissions and monitoring

## Study Plan

Day 1: SES use cases, sandbox, regions, identities, and verification.

Day 2: Domain verification, DKIM, SPF, DMARC, and Route 53 records.

Day 3: SMTP vs API sending, templates, attachments, and rate limits.

Day 4: Bounces, complaints, suppression lists, and reputation metrics.

Day 5: Production access request, security, monitoring, and email checklist.

## Learning Order

1. Choose the SES region.
2. Verify an email address or domain identity.
3. Add DKIM, SPF, and DMARC records in DNS.
4. Send test email through SMTP or AWS SDK.
5. Track bounces, complaints, and delivery metrics.
6. Request production access when the use case is ready.

## Mastery Checklist

- I can explain and use ses sandbox and production access.
- I can explain and use email and domain identities.
- I can explain and use dkim, spf, dmarc, and dns records.
- I can explain and use smtp credentials vs aws sdk sending.
- I can explain and use templates and transactional email.
- I can explain and use bounces, complaints, suppression, and reputation.
- I can explain and use iam permissions and monitoring.

## Exit Project

Add email sending design to a backend app with templates for verification, password reset, and notification emails. Include SES IAM policy notes and DNS records.
