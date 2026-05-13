# EC2 Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
chmod 400 key.pem
ssh -i key.pem ubuntu@PUBLIC_IP
sudo apt update
sudo systemctl status nginx
aws ec2 describe-instances
aws ec2 describe-security-groups
```

## Quick Rules

- EC2 provides virtual machines in AWS. You choose an AMI, instance type, network, storage, and security rules.
- Security groups are stateful virtual firewalls. Open only the ports you need, usually SSH from your IP and HTTP/HTTPS from the internet or a load balancer.
- IAM roles let EC2 instances access AWS services without storing access keys on the server.
- User data runs during instance launch and can install packages or bootstrap an app.
- For production, EC2 is usually placed behind a load balancer with health checks and an Auto Scaling group.

## Interview and Revision Questions

1. What is an AMI?
2. How is a security group different from an OS firewall?
3. Why use an IAM role on EC2?
4. What is user data?
5. What is the difference between stopping and terminating an instance?

## Official and Trusted Sources

- [Amazon EC2 User Guide](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/)
- [EC2 Security Groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-security-groups.html)
- [EC2 Key Pairs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html)
- [EC2 User Data](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html)
