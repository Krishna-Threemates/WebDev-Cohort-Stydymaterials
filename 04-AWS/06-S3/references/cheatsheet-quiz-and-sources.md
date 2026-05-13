# S3 Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
aws s3 ls
aws s3 mb s3://my-learning-bucket
aws s3 cp file.txt s3://my-learning-bucket/file.txt
aws s3 sync ./dist s3://my-site-bucket
aws s3api get-bucket-versioning --bucket my-learning-bucket
```

## Quick Rules

- S3 is object storage. It stores files as objects inside buckets with unique keys.
- Block Public Access should stay enabled unless you intentionally need public content and understand the policy.
- Bucket policies and IAM policies decide who can access objects. Use least privilege for app uploads and downloads.
- Versioning helps recover from accidental overwrites or deletes, but it can increase storage cost.
- Presigned URLs let a backend grant temporary access to upload or download a specific object without exposing AWS credentials.

## Interview and Revision Questions

1. What is an S3 object key?
2. Why is Block Public Access important?
3. When should you use presigned URLs?
4. What does versioning protect against?
5. How can lifecycle rules reduce cost?

## Official and Trusted Sources

- [Amazon S3 User Guide](https://docs.aws.amazon.com/AmazonS3/latest/userguide/)
- [S3 Security Best Practices](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html)
- [S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
- [S3 Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
