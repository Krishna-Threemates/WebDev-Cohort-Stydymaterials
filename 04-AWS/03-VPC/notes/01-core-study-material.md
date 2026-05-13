# VPC Core Study Material

## Big Picture

A VPC is your private network space inside AWS. Subnets divide that space across Availability Zones.

A public subnet has a route to an internet gateway. A private subnet does not directly receive inbound internet traffic.

NAT gateways let private subnet resources make outbound internet requests without accepting inbound internet traffic.

Security groups protect resources. Network ACLs protect subnets. Most app security starts with security groups.

VPC Flow Logs help troubleshoot traffic decisions and unexpected network behavior.

## Main Concepts

- CIDR blocks and IP planning
- Public and private subnets
- Route tables and internet gateways
- NAT gateways and outbound internet access
- Security groups and network ACLs
- VPC endpoints and private access to AWS services
- Flow logs and network troubleshooting

## Practical Workflow

1. Choose a CIDR range with room to grow.
2. Create public and private subnets in at least two Availability Zones.
3. Attach an internet gateway for public subnets.
4. Use NAT for private outbound traffic when needed.
5. Attach security groups with minimum required ports.
6. Enable flow logs for troubleshooting important networks.

## Commands and Examples

```bash
aws ec2 describe-vpcs
aws ec2 describe-subnets
aws ec2 describe-route-tables
aws ec2 describe-security-groups
aws ec2 describe-vpc-endpoints
```

## Common Mistakes

- Using a CIDR range that overlaps with another network.
- Putting databases in public subnets.
- Opening security groups too broadly.
- Forgetting NAT gateway cost.
- Troubleshooting without checking route tables first.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
