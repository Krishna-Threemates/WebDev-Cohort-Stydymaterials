# Docker Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
docker --version
docker build -t my-api:dev .
docker run --rm -p 3000:3000 --env-file .env my-api:dev
docker ps
docker logs CONTAINER_ID
docker exec -it CONTAINER_ID sh
docker compose up --build
docker compose down -v
```

## Quick Rules

- A Docker image is a packaged filesystem and metadata. A container is a running instance of an image.
- Dockerfiles should be small, repeatable, and explicit. Use .dockerignore to keep node_modules, logs, secrets, and local files out of builds.
- Containers are disposable. Persistent data belongs in volumes, databases, object storage, or other external storage.
- Docker Compose is ideal for local development stacks that need an app, database, Redis, and supporting services.
- Production images should avoid root users when possible, keep dependencies minimal, and scan for vulnerabilities.

## Interview and Revision Questions

1. What is the difference between an image and a container?
2. Why should you use .dockerignore?
3. What problem do volumes solve?
4. How do containers talk to each other in Docker Compose?
5. Why should production containers avoid running as root?

## Official and Trusted Sources

- [Docker Docs](https://docs.docker.com/)
- [Dockerfile Reference](https://docs.docker.com/reference/dockerfile/)
- [Docker Compose Docs](https://docs.docker.com/compose/)
- [Docker Build Best Practices](https://docs.docker.com/build/building/best-practices/)
