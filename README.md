# CloudKida Labs: React app on EC2, deployed to S3

Flow: EC2 → clone → install → test → build → S3

```bash
# 1. Install Git and npm (once per instance)
sudo yum install git npm -y

# 2. Get the code
git clone https://github.com/pushkar-khatavkar/react-ec2-s3-deploy
cd react-ec2-s3-deploy/

# 3. Install dependencies
npm install

# 4. Test on EC2 (port 3000; Ctrl+C to stop)
npm start

# 5. Create the production build
npm run build

# 6. Upload the build to S3
aws s3 cp ./build s3://cloudfrontpushkar-bucket/ --recursive
```

## Before you run these
- Allow port 3000 in the EC2 security group, then open `http://<EC2-public-IP>:3000`.
- The instance needs an IAM role (or credentials) with write access to the bucket.

App based on [kateFrontend/react-current-time](https://github.com/kateFrontend/react-current-time).
