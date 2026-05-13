# EC2 Practice Labs

## Lab 1: Guided Practice

1. Launch a small Ubuntu EC2 instance.
2. Allow SSH only from your IP and HTTP from anywhere for the lab.
3. SSH into the instance and install nginx.
4. Create a simple HTML page and access it in the browser.
5. Stop or terminate the instance after the lab and verify cleanup.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Opening SSH to 0.0.0.0/0 for long periods.
- Storing AWS access keys on an instance.
- Forgetting EBS volumes or Elastic IP costs.
- Running apps without systemd or restart policy.
- Skipping backups before server changes.

## Final Project

Deploy a Node API on EC2 behind nginx with a systemd service, environment file, security group rules, and a rollback note.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
