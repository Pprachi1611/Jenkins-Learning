# Day 2 - First Jenkins Pipeline

## Introduction

On Day 2, I explored **Jenkins Pipelines**, which are used to automate the software development workflow. Instead of manually executing commands on a server, Jenkins reads a **Jenkinsfile** from a source code repository and performs the defined stages automatically.

I created my first Pipeline Job using a GitHub repository, learned how Jenkins checks out source code, executes a Declarative Pipeline, uses Docker containers as build environments, and displays build logs through the Console Output.

---

## Objectives

- Understand what a Jenkins Pipeline is.
- Learn the purpose of a Jenkinsfile.
- Create and execute a Pipeline Job.
- Understand the Declarative Pipeline syntax.
- Learn how Jenkins integrates with Git and Docker.
- Read and analyze the Console Output.
- Understand the complete Pipeline execution flow.

---

## Topics Covered

- Pipeline Job
- Declarative Pipeline
- Jenkinsfile
- Pipeline Syntax
- Pipeline Stages
- Agent
- Steps
- Shell Commands (`sh`)
- GitHub Integration
- Source Code Management (SCM)
- Docker Agent
- Docker Container Execution
- Build History
- Workspace
- Console Output
- Pipeline Execution Flow

---

## Pipeline Execution Flow

```

User Starts Build
│
▼
Jenkins Reads Jenkinsfile
│
▼
Clone Git Repository
│
▼
Checkout Latest Commit
│
▼
Prepare Build Environment
│
▼
Pull Docker Image (if not available)
│
▼
Start Docker Container
│
▼
Execute Pipeline Stages
│
▼
Stop & Remove Container
│
▼
Display Build Result

```

---

## Learning Outcome

By the end of Day 2, I was able to:

- Create a Jenkins Pipeline Job.
- Execute a Jenkinsfile stored in GitHub.
- Understand the basic syntax of a Declarative Pipeline.
- Execute shell commands through Jenkins.
- Run a Pipeline inside a Docker container.
- Interpret the Console Output and build execution flow.
- Understand how Jenkins automates repetitive build tasks.

---

## Result

Successfully executed my first Jenkins Pipeline with a **Build Status: SUCCESS**.