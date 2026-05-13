# EC2 Core Study Material

## Big Picture

EC2 provides virtual machines in AWS. You choose an AMI, instance type, network, storage, and security rules.

Security groups are stateful virtual firewalls. Open only the ports you need, usually SSH from your IP and HTTP/HTTPS from the internet or a load balancer.

IAM roles let EC2 instances access AWS services without storing access keys on the server.

User data runs during instance launch and can install packages or bootstrap an app.

For production, EC2 is usually placed behind a load balancer with health checks and an Auto Scaling group.

## Main Concepts

- AMI and instance type selection
- Key pairs and SSH
- Security groups and inbound rules
- EBS volumes, snapshots, and Elastic IPs
- User data and bootstrapping
- IAM roles for instances
- Monitoring, logs, load balancers, and Auto Scaling

## Practical Workflow

1. Choose a region and VPC.
2. Launch an instance from a trusted AMI.
3. Create a security group with minimal inbound access.
4. Connect through SSH or Systems Manager.
5. Install runtime dependencies and deploy the app.
6. Add monitoring, backups, and cleanup notes.

## Commands and Examples

```bash
chmod 400 key.pem
ssh -i key.pem ubuntu@PUBLIC_IP
sudo apt update
sudo systemctl status nginx
aws ec2 describe-instances
aws ec2 describe-security-groups
```

## Common Mistakes

- Opening SSH to 0.0.0.0/0 for long periods.
- Storing AWS access keys on an instance.
- Forgetting EBS volumes or Elastic IP costs.
- Running apps without systemd or restart policy.
- Skipping backups before server changes.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
