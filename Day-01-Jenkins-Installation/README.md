# Day 1 - Jenkins Installation on AWS EC2

## Overview

In this task, Jenkins was installed and configured on an AWS EC2 Ubuntu server.

The main objectives were:

- Create and configure an AWS EC2 instance
- Configure Security Groups
- Connect to EC2 using SSH
- Install Java dependency
- Install Jenkins
- Troubleshoot Jenkins startup issues
- Access Jenkins Dashboard


---

# 1. Created AWS EC2 Instance

Created an Ubuntu EC2 instance for Jenkins.

## Instance Configuration

- Operating System: Ubuntu
- Instance Type: t3.micro
- SSH Key Pair: Created
- Security Group: Configured


The EC2 instance works as a Jenkins server where CI/CD pipelines can be executed.


---

# 2. Configured Security Group

Configured inbound rules:

| Type | Port | Source |
|------|------|--------|
| SSH | 22 | My IP |
| Custom TCP | 8080 | My IP |


## Purpose

### SSH Port 22

Used for connecting to the EC2 instance remotely.

### Port 8080

Used for accessing Jenkins Web Interface.


Example Jenkins URL:

```
http://xxxx:8080
```


---

# 3. Connected to EC2 Using SSH

Connected to EC2 using SSH key authentication.


Command:

```bash
ssh -i jenkins-key.pem ubuntu@xxxx
```


Learned about:

- SSH authentication
- Private key usage
- Public IP
- Public DNS


AWS provides:

## Public IP

```
xxxx
```


## Public DNS

```
xxxx
```


DNS is preferred because IP addresses can change.


---

# 4. Verified Java Installation

Checked Java version:

```bash
java -version
```


Initially Java 17 was installed.

Jenkins required Java 21.

Verified Java:

```bash
java --version
```


Output:

```
Java 21
```


---

# 5. Installed Jenkins


## Added Jenkins GPG Key

```bash
curl -fsSL https://pkg.jenkins.io/debian/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null
```


## Added Jenkins Repository

```bash
echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
```


## Updated Package List

```bash
sudo apt update
```


## Installed Jenkins

```bash
sudo apt install jenkins
```


---

# 6. Jenkins Startup Issue


After installation Jenkins failed to start.


Checked Jenkins status:

```bash
sudo systemctl status jenkins
```


Checked logs:

```bash
sudo journalctl -u jenkins -n 50 --no-pager
```


Error found:

```
Running with Java 17
Supported Java versions: 21,25
```


## Cause

Jenkins was using Java 17 instead of Java 21.


---

# 7. Debugged Java Configuration


Checked Java path:

```bash
readlink -f $(which java)
```


Checked Jenkins environment:

```bash
sudo systemctl show jenkins --property=Environment --no-pager
```


Checked Jenkins startup script:

```bash
head -100 /usr/bin/jenkins
```


---

# 8. Removed Java 17


Checked installed Java packages:

```bash
dpkg -l | grep openjdk
```


Removed Java 17:

```bash
sudo apt remove openjdk-17-jre
```


Removed unused packages:

```bash
sudo apt autoremove -y
```


Verified Java:

```bash
java -version
```


Output:

```
Java 21
```


---

# 9. Started Jenkins Successfully


Restarted Jenkins:

```bash
sudo systemctl restart jenkins
```


Checked status:

```bash
sudo systemctl status jenkins
```


Result:

```
Active: active (running)
```


---

# 10. Jenkins Initial Setup


Retrieved Jenkins administrator password:

```bash
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```


Completed:

- Installed Suggested Plugins
- Created Admin User
- Configured Jenkins URL
- Accessed Jenkins Dashboard


---

# Concepts Learned

## AWS

- EC2 Instance
- Security Groups
- SSH Access
- Public IP vs Public DNS


## Linux

- apt package management
- systemd services
- service logs
- troubleshooting


## Jenkins

- Jenkins installation
- Jenkins home directory
- Initial admin password
- Jenkins service management
- Java compatibility


---

# Final Outcome

Successfully installed Jenkins on AWS EC2.

Resolved a real-world Java compatibility issue and configured Jenkins successfully.

The Jenkins server is now ready for:

- CI/CD pipeline practice
- Git integration
- Docker automation
- Deployment automation
