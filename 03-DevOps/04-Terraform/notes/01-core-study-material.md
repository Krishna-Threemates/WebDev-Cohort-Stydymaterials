# Terraform Core Study Material

## Big Picture

Terraform describes infrastructure in code. The plan shows what Terraform intends to change before it changes anything.

State maps real infrastructure to your code. Protect state carefully because it can contain sensitive values and is required for safe changes.

Remote backends let teams share state and use locking to avoid simultaneous conflicting changes.

Modules package reusable infrastructure patterns. Use modules when repetition becomes risky or hard to maintain.

Production Terraform should use code review, plan review, least-privilege credentials, and clear separation between environments.

## Main Concepts

- Infrastructure as code concepts
- Providers, resources, data sources, variables, and outputs
- Terraform workflow commands
- State, remote backends, and locking
- Modules and environment structure
- Plan review and drift detection
- Secrets, IAM permissions, and CI integration

## Practical Workflow

1. Write provider and resource configuration.
2. Run terraform fmt and terraform validate.
3. Run terraform plan and review changes.
4. Apply only reviewed changes.
5. Store state remotely for team projects.
6. Use modules and variables to reduce duplication.

## Commands and Examples

```bash
terraform init
terraform fmt -recursive
terraform validate
terraform plan
terraform apply
terraform state list
terraform destroy
```

## Common Mistakes

- Committing local state files.
- Running apply without reviewing the plan.
- Putting secrets directly in .tf files.
- Manually changing cloud resources and ignoring drift.
- Using one state file for unrelated environments.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
