# Docker Core Study Material

## Big Picture

A Docker image is a packaged filesystem and metadata. A container is a running instance of an image.

Dockerfiles should be small, repeatable, and explicit. Use .dockerignore to keep node_modules, logs, secrets, and local files out of builds.

Containers are disposable. Persistent data belongs in volumes, databases, object storage, or other external storage.

Docker Compose is ideal for local development stacks that need an app, database, Redis, and supporting services.

Production images should avoid root users when possible, keep dependencies minimal, and scan for vulnerabilities.

## Main Concepts

- Images vs containers
- Dockerfile instructions and build cache
- Ports, env vars, logs, exec, and container lifecycle
- Volumes and persistent data
- Docker networks and service names
- Docker Compose for local stacks
- Registries, tags, security, and production concerns

## Practical Workflow

1. Write a Dockerfile for the app.
2. Add .dockerignore.
3. Build and run the image locally.
4. Use docker logs and docker exec for inspection.
5. Add docker-compose.yml for app dependencies.
6. Tag and push images to a registry through CI.

## Commands and Examples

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

## Common Mistakes

- Copying node_modules into the image.
- Storing database data only inside a disposable container layer.
- Putting secrets in Dockerfiles.
- Using latest tags for production without control.
- Building huge images with unnecessary tools.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
