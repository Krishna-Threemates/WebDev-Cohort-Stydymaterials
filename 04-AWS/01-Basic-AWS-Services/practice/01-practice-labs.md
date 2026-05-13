# Basic AWS Services Practice Labs

## Lab 1: Guided Practice

1. Create a learning budget with alerts.
2. Enable MFA on the root account.
3. Create an IAM role or user for CLI practice with limited permissions.
4. Configure AWS CLI and run sts get-caller-identity.
5. List regions and write down the region you will use for labs.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Using root access for normal work.
- Creating broad admin keys and storing them locally forever.
- Forgetting to delete lab resources.
- Ignoring budgets and billing alarms.
- Deploying without a naming and tagging plan.

## Final Project

Create a one-page AWS account safety checklist for future deployments, including IAM, budget, tags, logs, and cleanup rules.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
