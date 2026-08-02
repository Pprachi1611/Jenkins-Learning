# Jenkins Installation on AWS EC2 - Commands


# SSH Commands

## Connect to EC2

```bash
ssh -i jenkins-key.pem ubuntu@xxxx
```


## Connect using DNS

```bash
ssh -i jenkins-key.pem ubuntu@xxxx
```


---

# Java Commands


## Check Java Version

```bash
java -version
```


```bash
java --version
```


## Check Java Location

```bash
readlink -f $(which java)
```


## Check Installed Java Packages

```bash
dpkg -l | grep openjdk
```


## Remove Java 17

```bash
sudo apt remove openjdk-17-jre
```


## Remove Unused Packages

```bash
sudo apt autoremove -y
```


---

# Jenkins Repository Commands


## Download Jenkins GPG Key

```bash
curl -fsSL https://pkg.jenkins.io/debian/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null
```


## Add Jenkins Repository

```bash
echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
```


## Update Packages

```bash
sudo apt update
```


## Install Jenkins

```bash
sudo apt install jenkins
```


---

# Jenkins Service Commands


## Start Jenkins

```bash
sudo systemctl start jenkins
```


## Restart Jenkins

```bash
sudo systemctl restart jenkins
```


## Stop Jenkins

```bash
sudo systemctl stop jenkins
```


## Check Jenkins Status

```bash
sudo systemctl status jenkins
```


---

# Jenkins Logs


## View Jenkins Logs

```bash
sudo journalctl -u jenkins -n 50 --no-pager
```


---

# Jenkins Information Commands


## Check Jenkins Version

```bash
jenkins --version
```


## Get Initial Admin Password

```bash
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```


---

# Jenkins Debugging Commands


## Check Jenkins Environment

```bash
sudo systemctl show jenkins --property=Environment --no-pager
```


## Check Jenkins Startup Script

```bash
head -100 /usr/bin/jenkins
```


---

# Linux Commands


## Current User

```bash
whoami
```


## System Information

```bash
uname -a
```


## List Running Services

```bash
systemctl list-units --type=service
```


## Update Packages

```bash
sudo apt update
```


## Install Package

```bash
sudo apt install package-name
```


## Remove Package

```bash
sudo apt remove package-name
```


---

# Jenkins Dashboard


URL:

```
http://xxxx:8080
```
