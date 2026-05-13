# Terraform Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
terraform init
terraform fmt -recursive
terraform validate
terraform plan
terraform apply
terraform state list
terraform destroy
```

## Quick Rules

- Terraform describes infrastructure in code. The plan shows what Terraform intends to change before it changes anything.
- State maps real infrastructure to your code. Protect state carefully because it can contain sensitive values and is required for safe changes.
- Remote backends let teams share state and use locking to avoid simultaneous conflicting changes.
- Modules package reusable infrastructure patterns. Use modules when repetition becomes risky or hard to maintain.
- Production Terraform should use code review, plan review, least-privilege credentials, and clear separation between environments.

## Interview and Revision Questions

1. Why is Terraform state important?
2. What is the difference between plan and apply?
3. Why use remote state?
4. When should you create a module?
5. How do you reduce risk before changing production infrastructure?

## Official and Trusted Sources

- [Terraform Documentation](https://developer.hashicorp.com/terraform/docs)
- [Terraform Language](https://developer.hashicorp.com/terraform/language)
- [Terraform CLI](https://developer.hashicorp.com/terraform/cli)
- [Terraform Tutorials](https://developer.hashicorp.com/terraform/tutorials)
