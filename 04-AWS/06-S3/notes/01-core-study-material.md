# S3 Core Study Material

## Big Picture

S3 is object storage. It stores files as objects inside buckets with unique keys.

Block Public Access should stay enabled unless you intentionally need public content and understand the policy.

Bucket policies and IAM policies decide who can access objects. Use least privilege for app uploads and downloads.

Versioning helps recover from accidental overwrites or deletes, but it can increase storage cost.

Presigned URLs let a backend grant temporary access to upload or download a specific object without exposing AWS credentials.

## Main Concepts

- Buckets, objects, keys, and prefixes
- Storage classes and lifecycle rules
- Block Public Access, bucket policies, and IAM
- Encryption and versioning
- Static website hosting and CloudFront
- CORS and browser uploads
- Presigned URLs and server-side file flows

## Practical Workflow

1. Create a bucket in the right region.
2. Keep public access blocked for private app data.
3. Add encryption and versioning when needed.
4. Use lifecycle rules to control cost.
5. Use presigned URLs for browser uploads.
6. Use CloudFront for public static assets at scale.

## Commands and Examples

```bash
aws s3 ls
aws s3 mb s3://my-learning-bucket
aws s3 cp file.txt s3://my-learning-bucket/file.txt
aws s3 sync ./dist s3://my-site-bucket
aws s3api get-bucket-versioning --bucket my-learning-bucket
```

## Common Mistakes

- Making buckets public by accident.
- Putting secrets in object metadata.
- Forgetting CORS for browser uploads.
- Using one bucket policy for every environment without review.
- Keeping old object versions forever without a lifecycle plan.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
