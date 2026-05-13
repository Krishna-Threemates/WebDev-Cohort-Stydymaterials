# SES Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
aws sesv2 list-email-identities
aws sesv2 get-account
aws sesv2 send-email --from-email-address sender@example.com --destination ToAddresses=receiver@example.com --content '{}'
```

## Quick Rules

- Amazon SES sends email for applications. Common use cases include verification emails, password resets, notifications, and transactional messages.
- New SES accounts usually start in sandbox mode. Sandbox restrictions limit who you can send to until production access is approved.
- Domain verification and DKIM help prove that your app is allowed to send mail for your domain.
- Handle bounces and complaints. Poor handling can damage sender reputation and deliverability.
- Limit SES permissions. An app that sends email does not need broad AWS admin access.

## Interview and Revision Questions

1. What is SES sandbox mode?
2. Why verify a domain identity?
3. What do DKIM, SPF, and DMARC help with?
4. Why must bounces and complaints be handled?
5. When should you use SMTP vs the AWS SDK?

## Official and Trusted Sources

- [Amazon SES Developer Guide](https://docs.aws.amazon.com/ses/latest/dg/)
- [SES Identities](https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html)
- [SES Sandbox](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html)
- [SES Email Authentication](https://docs.aws.amazon.com/ses/latest/dg/email-authentication-methods.html)
