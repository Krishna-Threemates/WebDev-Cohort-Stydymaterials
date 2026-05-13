# SES Practice Labs

## Lab 1: Guided Practice

1. Verify a test sender identity.
2. Send a test email to a verified receiver in sandbox.
3. Create DNS records needed for a domain identity design.
4. Write a password reset email template.
5. Document bounce and complaint handling flow.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Assuming sandbox can send to any address.
- Skipping DKIM/SPF/DMARC setup.
- Ignoring complaint rates.
- Sending marketing email without unsubscribe and consent planning.
- Giving the app overly broad IAM permissions.

## Final Project

Add email sending design to a backend app with templates for verification, password reset, and notification emails. Include SES IAM policy notes and DNS records.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
