# Terraform Practice Labs

## Lab 1: Guided Practice

1. Create a Terraform project with variables and outputs.
2. Use a provider and create a simple resource in a safe sandbox account.
3. Run fmt, validate, plan, and apply.
4. Change one variable and inspect the new plan.
5. Document what state file contains and where it is stored.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Committing local state files.
- Running apply without reviewing the plan.
- Putting secrets directly in .tf files.
- Manually changing cloud resources and ignoring drift.
- Using one state file for unrelated environments.

## Final Project

Create Terraform for an AWS static website foundation: S3 bucket, bucket policy, optional CloudFront notes, and outputs for important names.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
