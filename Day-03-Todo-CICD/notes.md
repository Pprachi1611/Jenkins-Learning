# Day 03 Notes - Multi-Container Todo Application with Jenkins CI/CD

## Objective

The objective of this project is to understand how Jenkins automates the deployment of a multi-container application using Docker and Docker Compose.

Instead of manually building images and starting containers, Jenkins performs these tasks automatically through a pipeline.

---

# Application Architecture

```
                Browser
                    │
                    ▼
         Node.js + Express Application
                    │
                    ▼
             MySQL Database
```

The application consists of two services:

1. Node.js Application
2. MySQL Database

Docker Compose manages both containers.

---

# Dockerfile

The Dockerfile defines how the Docker image for the Node.js application is created.

```dockerfile
FROM node:22-alpine
```

### FROM

- Specifies the base image.
- Uses the official Node.js image.
- Alpine Linux keeps the image lightweight.

---

```dockerfile
WORKDIR /app
```

### WORKDIR

Creates the working directory inside the container.

Instead of repeatedly changing directories, every following instruction executes inside `/app`.

---

```dockerfile
COPY package*.json ./
```

### COPY package*.json

Copies only the dependency files.

Why?

Docker caches layers.

If only application code changes, Docker reuses the cached dependency installation instead of running `npm install` again.

This significantly reduces build time.

---

```dockerfile
RUN npm install
```

### RUN

Executes commands while building the Docker image.

Here it installs all project dependencies.

The generated image already contains the required packages.

---

```dockerfile
COPY . .
```

### COPY . .

Copies the remaining application source code into the image.

This includes:

- app.js
- routes/
- public/
- db/
- sql/

---

```dockerfile
EXPOSE 3000
```

### EXPOSE

Documents that the application listens on port 3000.

It does **not** publish the port.

Actual port mapping is performed by Docker Compose.

---

```dockerfile
CMD ["node","app.js"]
```

### CMD

Specifies the command executed when the container starts.

The Express server starts automatically.

---

# Docker Compose

Docker Compose is used to run multiple containers together.

Our application contains two services.

```
services
├── app
└── mysql
```

---

## App Service

```yaml
build: .
```

Builds the application image using the Dockerfile in the current directory.

---

```yaml
ports:
  - "3000:3000"
```

Maps

```
Host Port : Container Port
```

Browser requests to

```
localhost:3000
```

are forwarded to the Express server inside the container.

---

```yaml
environment:
```

Passes environment variables to the Node.js container.

```
DB_HOST=mysql
```

is important because the application no longer connects to localhost.

Docker Compose automatically creates a network where containers communicate using service names.

Therefore,

```
mysql
```

becomes the hostname.

---

```yaml
depends_on:
  - mysql
```

Ensures Docker starts the MySQL container before the application container.

---

# MySQL Service

```yaml
image: mysql:8.0
```

Uses the official MySQL image from Docker Hub.

Unlike the application container, we do not create a custom image.

---

```yaml
MYSQL_ROOT_PASSWORD
```

Creates the MySQL root user password.

---

```yaml
MYSQL_DATABASE
```

Automatically creates the database during the first startup.

---

```yaml
volumes:
```

```
mysql-data:/var/lib/mysql
```

Stores MySQL data outside the container.

Without this volume, deleting the container would remove all stored data.

---

```
./sql/init.sql:/docker-entrypoint-initdb.d/init.sql
```

When MySQL starts for the first time, every SQL file inside

```
/docker-entrypoint-initdb.d/
```

is executed automatically.

This creates the required tables.

---

# Docker Networking

Docker Compose automatically creates a private network.

```
Node Container
       │
       │
       ▼
MySQL Container
```

The Node application connects using

```
DB_HOST=mysql
```

instead of

```
localhost
```

because localhost always refers to the current container.

---

# Jenkins Pipeline

The Jenkinsfile automates the deployment process.

Typical stages are:

```
Checkout Source Code
        │
        ▼
Build Docker Image
        │
        ▼
Stop Existing Containers
        │
        ▼
Start Updated Containers
        │
        ▼
Deployment Complete
```

---

# Pipeline Flow

```
Developer

    │

Git Push

    │

GitHub Repository

    │

Jenkins Pipeline

    │

Checkout Code

    │

Docker Build

    │

Docker Compose Down

    │

Docker Compose Up

    │

Updated Application Running
```

---

# Why Docker Compose?

Without Docker Compose

```
docker run ...

docker run ...

docker network ...

docker volume ...
```

Many commands are required.

With Docker Compose

```
docker compose up
```

Everything starts automatically.

---

# Difference Between Dockerfile and Docker Compose

Dockerfile

- Creates one Docker image.
- Defines how the application image is built.

Docker Compose

- Runs multiple containers.
- Connects containers using networks.
- Creates volumes.
- Passes environment variables.
- Starts the complete application.

---

# Learning Outcomes

After completing this project, I learned:

- Writing Dockerfiles
- Docker image build process
- Docker layer caching
- Docker Compose
- Multi-container applications
- Docker networking
- Docker volumes
- Environment variables
- SQL initialization scripts
- Jenkins pipeline automation
- CI/CD deployment workflow