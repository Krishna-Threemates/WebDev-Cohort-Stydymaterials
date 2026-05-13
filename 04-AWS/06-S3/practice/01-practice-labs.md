# S3 Practice Labs

## Lab 1: Guided Practice

1. Create a private S3 bucket.
2. Upload and download one file with the AWS CLI.
3. Enable versioning and upload a changed file.
4. Create a lifecycle rule design for old logs.
5. Write a backend flow for generating presigned upload URLs.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Making buckets public by accident.
- Putting secrets in object metadata.
- Forgetting CORS for browser uploads.
- Using one bucket policy for every environment without review.
- Keeping old object versions forever without a lifecycle plan.

## Final Project

Design file uploads for a full-stack app using S3 presigned URLs, private objects, metadata, validation rules, and cleanup lifecycle policy.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
