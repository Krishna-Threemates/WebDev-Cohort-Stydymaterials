# Command Index

## Git and GitHub

```bash
git status
git add .
git commit -m "Message"
git switch -c feature/name
git push -u origin feature/name
```

## Node and npm

```bash
node --version
npm init -y
npm install
npm run dev
npm test
```

## Docker

```bash
docker build -t app:dev .
docker run --rm -p 3000:3000 app:dev
docker compose up --build
docker compose down -v
docker logs CONTAINER_ID
```

## PostgreSQL

```bash
psql -U postgres
\\l
\\dt
pg_dump app_db > backup.sql
```

## Linux

```bash
ls -la
chmod 600 key.pem
systemctl status service-name
journalctl -u service-name -n 100
ss -tulpn
```

## Terraform

```bash
terraform init
terraform fmt -recursive
terraform validate
terraform plan
terraform apply
```

## AWS CLI

```bash
aws sts get-caller-identity
aws ec2 describe-instances
aws s3 ls
aws route53 list-hosted-zones
```
