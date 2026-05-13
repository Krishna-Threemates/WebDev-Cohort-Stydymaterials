# VPC Practice Labs

## Lab 1: Guided Practice

1. Draw a VPC with 2 public and 2 private subnets.
2. Create route tables for public and private subnets.
3. Place a bastion or test instance in a public subnet.
4. Place a private instance in a private subnet.
5. Verify which resources can reach the internet and why.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Using a CIDR range that overlaps with another network.
- Putting databases in public subnets.
- Opening security groups too broadly.
- Forgetting NAT gateway cost.
- Troubleshooting without checking route tables first.

## Final Project

Design a VPC for a web app with load balancer in public subnets and app/database resources in private subnets. Include route table and security group rules.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
