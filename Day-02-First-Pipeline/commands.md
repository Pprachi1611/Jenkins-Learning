

# Understanding the Jenkinsfile

## Basic Structure

```groovy
pipeline {

    agent any

    stages {

        stage('Build') {

            steps {

                sh 'echo Hello Jenkins'

            }

        }

    }

}
```

---

## 1. pipeline

```groovy
pipeline {

}
```

- Defines the beginning of a Jenkins Declarative Pipeline.
- Every Jenkinsfile starts with a `pipeline` block.
- It contains all pipeline configuration.

---

## 2. agent

```groovy
agent any
```

Specifies where the pipeline should execute.

### Common Options

```groovy
agent any
```

Runs on any available Jenkins agent.

```groovy
agent none
```

No global agent is allocated. Each stage must define its own agent.

```groovy
agent {
    docker {
        image 'node:16-alpine'
    }
}
```

Runs the pipeline inside a Docker container.

---

## 3. stages

```groovy
stages {

}
```

Groups all the stages of the pipeline.

A pipeline can contain multiple stages.

Example:

```groovy
stages {

    stage('Build') { }

    stage('Test') { }

    stage('Deploy') { }

}
```

---

## 4. stage

```groovy
stage('Build') {

}
```

Represents a single phase of the pipeline.

Examples:

- Checkout
- Build
- Test
- Package
- Deploy

Stages are executed sequentially.

---

## 5. steps

```groovy
steps {

}
```

Contains the commands executed within a stage.

Every stage must contain one or more steps.

---

## 6. sh

```groovy
sh 'pwd'
```

Executes a Linux shell command.

Examples:

```groovy
sh 'pwd'
sh 'ls -la'
sh 'date'
sh 'node --version'
```

---

## Multiple Commands

```groovy
steps {

    sh '''

    pwd
    ls -la
    date

    '''

}
```

Triple quotes allow multiple shell commands to be executed together.

---

## 7. environment

```groovy
environment {

    APP_NAME = "Demo"

}
```

Defines environment variables that can be used throughout the pipeline.

Usage:

```groovy
sh 'echo $APP_NAME'
```

---

## 8. post

Runs after all stages are complete.

```groovy
post {

    always {

        echo 'Pipeline Finished'

    }

}
```

### success

Runs only if the build succeeds.

```groovy
post {

    success {

        echo 'Build Successful'

    }

}
```

### failure

Runs only if the build fails.

```groovy
post {

    failure {

        echo 'Build Failed'

    }

}
```

---

# Pipeline Execution Summary

```
Start Pipeline
      │
      ▼
Read Jenkinsfile
      │
      ▼
Clone Repository
      │
      ▼
Checkout Source Code
      │
      ▼
Allocate Agent
      │
      ▼
Execute Stages
      │
      ▼
Run Shell Commands
      │
      ▼
Post Actions
      │
      ▼
Build Result
```

---

# Build Result

```
SUCCESS
```

Indicates that every stage completed successfully without errors.