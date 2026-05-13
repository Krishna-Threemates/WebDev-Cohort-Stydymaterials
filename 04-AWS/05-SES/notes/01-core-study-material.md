# SES Core Study Material

## Big Picture

Amazon SES sends email for applications. Common use cases include verification emails, password resets, notifications, and transactional messages.

New SES accounts usually start in sandbox mode. Sandbox restrictions limit who you can send to until production access is approved.

Domain verification and DKIM help prove that your app is allowed to send mail for your domain.

Handle bounces and complaints. Poor handling can damage sender reputation and deliverability.

Limit SES permissions. An app that sends email does not need broad AWS admin access.

## Main Concepts

- SES sandbox and production access
- Email and domain identities
- DKIM, SPF, DMARC, and DNS records
- SMTP credentials vs AWS SDK sending
- Templates and transactional email
- Bounces, complaints, suppression, and reputation
- IAM permissions and monitoring

## Practical Workflow

1. Choose the SES region.
2. Verify an email address or domain identity.
3. Add DKIM, SPF, and DMARC records in DNS.
4. Send test email through SMTP or AWS SDK.
5. Track bounces, complaints, and delivery metrics.
6. Request production access when the use case is ready.

## Commands and Examples

```bash
aws sesv2 list-email-identities
aws sesv2 get-account
aws sesv2 send-email --from-email-address sender@example.com --destination ToAddresses=receiver@example.com --content '{}'
```

## Common Mistakes

- Assuming sandbox can send to any address.
- Skipping DKIM/SPF/DMARC setup.
- Ignoring complaint rates.
- Sending marketing email without unsubscribe and consent planning.
- Giving the app overly broad IAM permissions.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
