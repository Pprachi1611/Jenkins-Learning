# Day 03 - Multi-Container Todo Application using Jenkins CI/CD

## Objective

The goal of this project is to understand how Jenkins automates the build and deployment of a multi-container application using Docker and Docker Compose.

Instead of deploying the application manually, Jenkins performs all the required steps whenever changes are pushed to GitHub.

---

# Project Architecture

```
Browser
   │
   ▼
Node.js + Express
   │
   ▼
MySQL Database
```

The application consists of two Docker containers:

- Node.js + Express Application
- MySQL Database

Docker Compose is used to run both containers together.

---

# Project Structure

```
Day-03-Todo-CICD
│
├── README.md
├── commands.md
│
└── todo-app
    │
    ├── app.js
    ├── package.json
    ├── Dockerfile
    ├── docker-compose.yml
    ├── Jenkinsfile
    │
    ├── db
    ├── routes
    ├── public
    └── sql
```

---

# Technologies Used

- Jenkins
- Docker
- Docker Compose
- Node.js
- Express.js
- MySQL
- HTML
- CSS
- JavaScript

---

# Dockerfile

The Dockerfile is responsible for creating the Docker image of the Node.js application.

### Responsibilities

- Uses Node.js base image
- Creates working directory
- Copies dependency files
- Installs dependencies
- Copies application source code
- Exposes application port
- Starts the application

Build Flow

```
Node Base Image
        │
        ▼
Create /app
        │
        ▼
Copy package.json
        │
        ▼
npm install
        │
        ▼
Copy Source Code
        │
        ▼
Expose Port 3000
        │
        ▼
Start Express Server
```

---

# Docker Compose

Docker Compose is responsible for running multiple containers together.

Services used:

- app
- mysql

Docker Compose automatically creates a Docker network allowing the application container to communicate with the MySQL container using:

```
DB_HOST=mysql
```

instead of localhost.

The SQL initialization script is automatically executed when the MySQL container starts for the first time.

---

# Jenkins Pipeline

The Jenkins Pipeline automates the deployment process.

Pipeline stages include:

1. Checkout Source Code
2. Build Docker Image
3. Stop Existing Containers
4. Start Updated Containers
5. Verify Successful Deployment

Pipeline Flow

```
Developer
     │
Git Push
     │
     ▼
GitHub
     │
     ▼
Jenkins
     │
     ▼
Checkout Repository
     │
     ▼
Docker Build
     │
     ▼
Docker Compose Down
     │
     ▼
Docker Compose Up
     │
     ▼
Updated Application Running
```

---

# CI/CD Workflow

```
Code Change
     │
     ▼
Push to GitHub
     │
     ▼
Jenkins Trigger
     │
     ▼
Clone Repository
     │
     ▼
Build Docker Image
     │
     ▼
Run Docker Compose
     │
     ▼
Deploy Updated Containers
```

---

# Learning Outcomes

After completing this project I learned:

- Creating a multi-container application
- Writing Dockerfiles
- Creating Docker Compose configurations
- Connecting containers using Docker Networking
- Passing Environment Variables
- Initializing MySQL using SQL scripts
- Building Docker images
- Running containers using Docker Compose
- Creating Jenkins Pipelines
- Automating Docker deployments with Jenkins

---

# Future Improvements

- Add Docker image push to Docker Hub
- Add Jenkins Webhooks
- Add automated testing stage
- Add image versioning
- Deploy on AWS EC2