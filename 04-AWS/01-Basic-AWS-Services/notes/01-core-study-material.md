# Basic AWS Services Core Study Material

## Big Picture

AWS is organized by accounts and regions. Regions contain multiple Availability Zones so you can design for high availability.

IAM controls who can do what. Use MFA, least privilege, and roles instead of long-lived root or admin access.

The shared responsibility model means AWS secures the cloud infrastructure, while you secure your data, identities, configurations, and application choices.

Cost control is a technical skill. Use budgets, billing alerts, tags, and regular cleanup for learning accounts.

CloudWatch helps observe resources, while CloudTrail records account API activity.

## Main Concepts

- Regions, Availability Zones, and edge locations
- IAM identities, policies, roles, and MFA
- Compute, storage, database, and networking service families
- Shared responsibility model
- AWS CLI and CloudShell
- CloudWatch, CloudTrail, budgets, and tags
- Account safety and least privilege

## Practical Workflow

1. Secure the root account with MFA.
2. Create admin access through IAM Identity Center or a limited admin user for learning.
3. Set a monthly budget and billing alert.
4. Install and configure AWS CLI for a sandbox account.
5. Use tags for owner, project, and environment.
6. Clean up unused resources after labs.

## Commands and Examples

```bash
aws --version
aws configure
aws sts get-caller-identity
aws ec2 describe-regions
aws cloudwatch list-metrics
```

## Common Mistakes

- Using root access for normal work.
- Creating broad admin keys and storing them locally forever.
- Forgetting to delete lab resources.
- Ignoring budgets and billing alarms.
- Deploying without a naming and tagging plan.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
