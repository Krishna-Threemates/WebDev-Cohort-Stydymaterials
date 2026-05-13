# VPC Roadmap and Study Plan

## Goal

Design secure AWS networks with CIDR ranges, subnets, route tables, internet gateways, NAT, security groups, and VPC endpoints.

## Topic Map

- CIDR blocks and IP planning
- Public and private subnets
- Route tables and internet gateways
- NAT gateways and outbound internet access
- Security groups and network ACLs
- VPC endpoints and private access to AWS services
- Flow logs and network troubleshooting

## Study Plan

Day 1: CIDR, private IPs, VPCs, subnets, and Availability Zones.

Day 2: Route tables, internet gateways, public subnets, and private subnets.

Day 3: NAT gateways, security groups, network ACLs, and flow logs.

Day 4: VPC peering, endpoints, DNS settings, and load balancer placement.

Day 5: Design a two-tier app network and review security tradeoffs.

## Learning Order

1. Choose a CIDR range with room to grow.
2. Create public and private subnets in at least two Availability Zones.
3. Attach an internet gateway for public subnets.
4. Use NAT for private outbound traffic when needed.
5. Attach security groups with minimum required ports.
6. Enable flow logs for troubleshooting important networks.

## Mastery Checklist

- I can explain and use cidr blocks and ip planning.
- I can explain and use public and private subnets.
- I can explain and use route tables and internet gateways.
- I can explain and use nat gateways and outbound internet access.
- I can explain and use security groups and network acls.
- I can explain and use vpc endpoints and private access to aws services.
- I can explain and use flow logs and network troubleshooting.

## Exit Project

Design a VPC for a web app with load balancer in public subnets and app/database resources in private subnets. Include route table and security group rules.
