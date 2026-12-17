# 1. Install Git and npm (once per instance)
sudo yum install git npm -y

# 2. Get the code
git clone https://github.com/kateFrontend/react-current-time
cd react-current-time/

# 3. Install dependencies
npm install

# 4. Test on EC2 (port 3000; Ctrl+C to stop)
npm start

# 5. Create the production build
npm run build

# 6. Upload the build to S3
aws s3 cp ./build s3://cloudfrontpushkar-bucket/ --recursive
