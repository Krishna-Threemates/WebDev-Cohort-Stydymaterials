# Basic AWS Services Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
aws --version
aws configure
aws sts get-caller-identity
aws ec2 describe-regions
aws cloudwatch list-metrics
```

## Quick Rules

- AWS is organized by accounts and regions. Regions contain multiple Availability Zones so you can design for high availability.
- IAM controls who can do what. Use MFA, least privilege, and roles instead of long-lived root or admin access.
- The shared responsibility model means AWS secures the cloud infrastructure, while you secure your data, identities, configurations, and application choices.
- Cost control is a technical skill. Use budgets, billing alerts, tags, and regular cleanup for learning accounts.
- CloudWatch helps observe resources, while CloudTrail records account API activity.

## Interview and Revision Questions

1. What is the difference between a region and an Availability Zone?
2. Why should the root account not be used for daily work?
3. What is least privilege?
4. What does CloudTrail record?
5. Why are tags important?

## Official and Trusted Sources

- [AWS Documentation](https://docs.aws.amazon.com/)
- [AWS IAM User Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/)
- [AWS CLI Docs](https://docs.aws.amazon.com/cli/)
- [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)
