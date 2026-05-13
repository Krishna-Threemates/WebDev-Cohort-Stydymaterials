# Docker Roadmap and Study Plan

## Goal

Package applications into containers, write production-minded Dockerfiles, use Docker Compose, and understand images, volumes, networks, and registries.

## Topic Map

- Images vs containers
- Dockerfile instructions and build cache
- Ports, env vars, logs, exec, and container lifecycle
- Volumes and persistent data
- Docker networks and service names
- Docker Compose for local stacks
- Registries, tags, security, and production concerns

## Study Plan

Day 1: Images, containers, Docker Engine, Docker CLI, and container lifecycle.

Day 2: Dockerfiles, layers, build context, .dockerignore, and image size.

Day 3: Ports, environment variables, volumes, networks, and logs.

Day 4: Docker Compose for multi-container apps with API, database, and Redis.

Day 5: Registries, tags, security scanning, non-root users, and deployment basics.

## Learning Order

1. Write a Dockerfile for the app.
2. Add .dockerignore.
3. Build and run the image locally.
4. Use docker logs and docker exec for inspection.
5. Add docker-compose.yml for app dependencies.
6. Tag and push images to a registry through CI.

## Mastery Checklist

- I can explain and use images vs containers.
- I can explain and use dockerfile instructions and build cache.
- I can explain and use ports, env vars, logs, exec, and container lifecycle.
- I can explain and use volumes and persistent data.
- I can explain and use docker networks and service names.
- I can explain and use docker compose for local stacks.
- I can explain and use registries, tags, security, and production concerns.

## Exit Project

Dockerize a full-stack local development environment with frontend, backend, PostgreSQL, and Redis. Include a README explaining build, run, logs, and cleanup commands.
