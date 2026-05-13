# Route53 Practice Labs

## Lab 1: Guided Practice

1. Create a hosted zone for a test domain or use a mock design if no domain is available.
2. Add A/CNAME-style records for app and api.
3. Add TXT records for a verification example.
4. Use dig or nslookup to inspect DNS answers.
5. Write down what each record does and who owns it.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Deleting NS records without understanding delegation.
- Using CNAME at the zone apex when an alias is required.
- Setting very high TTL before migrations.
- Mixing DNS hosting between providers accidentally.
- Changing email records without planning deliverability.

## Final Project

Plan DNS for a full-stack app: root domain, www, api, email records, certificate validation, and a rollback plan for DNS changes.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
