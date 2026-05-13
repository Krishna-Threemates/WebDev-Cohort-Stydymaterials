# EC2 Roadmap and Study Plan

## Goal

Launch, secure, connect to, operate, and troubleshoot virtual servers on AWS EC2 for backend app deployments.

## Topic Map

- AMI and instance type selection
- Key pairs and SSH
- Security groups and inbound rules
- EBS volumes, snapshots, and Elastic IPs
- User data and bootstrapping
- IAM roles for instances
- Monitoring, logs, load balancers, and Auto Scaling

## Study Plan

Day 1: AMIs, instance types, key pairs, security groups, and launch flow.

Day 2: SSH, user data, package installation, and app setup.

Day 3: EBS volumes, snapshots, Elastic IPs, and backups.

Day 4: IAM roles, CloudWatch logs/metrics, Systems Manager, and patching.

Day 5: Load balancing, Auto Scaling basics, deployment checklist, and cleanup.

## Learning Order

1. Choose a region and VPC.
2. Launch an instance from a trusted AMI.
3. Create a security group with minimal inbound access.
4. Connect through SSH or Systems Manager.
5. Install runtime dependencies and deploy the app.
6. Add monitoring, backups, and cleanup notes.

## Mastery Checklist

- I can explain and use ami and instance type selection.
- I can explain and use key pairs and ssh.
- I can explain and use security groups and inbound rules.
- I can explain and use ebs volumes, snapshots, and elastic ips.
- I can explain and use user data and bootstrapping.
- I can explain and use iam roles for instances.
- I can explain and use monitoring, logs, load balancers, and auto scaling.

## Exit Project

Deploy a Node API on EC2 behind nginx with a systemd service, environment file, security group rules, and a rollback note.
