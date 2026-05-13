# VPC Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
aws ec2 describe-vpcs
aws ec2 describe-subnets
aws ec2 describe-route-tables
aws ec2 describe-security-groups
aws ec2 describe-vpc-endpoints
```

## Quick Rules

- A VPC is your private network space inside AWS. Subnets divide that space across Availability Zones.
- A public subnet has a route to an internet gateway. A private subnet does not directly receive inbound internet traffic.
- NAT gateways let private subnet resources make outbound internet requests without accepting inbound internet traffic.
- Security groups protect resources. Network ACLs protect subnets. Most app security starts with security groups.
- VPC Flow Logs help troubleshoot traffic decisions and unexpected network behavior.

## Interview and Revision Questions

1. What makes a subnet public?
2. Why use private subnets?
3. What does a NAT gateway do?
4. How are security groups and network ACLs different?
5. When would you use a VPC endpoint?

## Official and Trusted Sources

- [Amazon VPC User Guide](https://docs.aws.amazon.com/vpc/latest/userguide/)
- [VPC Subnets](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)
- [VPC Route Tables](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html)
- [VPC Security Groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)
