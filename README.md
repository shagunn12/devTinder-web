# DevTinder

- Created a React + Vite application
- Removed unnecessary code
- Installed Tailwind
- Add NavBar
- Install react-router-dom
- Install react-redux redux/toolkit
- Setup appStore, slices
- Built logout feature
- Feed component

# Deployment

- Signup on AWS
- Launch an EC2 instance
- chmod 400 "devTinder-secret.pem"
- ssh -i "devTinder-secret.pem" ubuntu@ec2-44-203-22-226.compute-1.amazonaws.com
- Install Node of same version
- Git clone
- Frontend
  - npm install -> dependencies installed
  - npm run build
  - sudo apt update
  - sudo apt install nginx
  - sudo systemctl start nginx
  - sudo systemctl enable nginx
  - Copy code from dist(build files) to nginx /var/www/html/
  - sudo scp -r dist/\* /var/www/html/
  - Enable port 80 on your instance
- Backend
  - Allowed EC2 publid IP on MongoDB
  - Installed pm2 -> npm install pm2 -g
  - pm2 start npm --name "devtinder-backend" -- start
  - pm2 logs, pm2, list, pm2 stop , pm2 delete
  - config nginx
  - restart nginx
  - Modify the frontend BASE_URL project to /api

## Nginx config

- server name http://98.130.119.215/
- location /api/ {
  proxy_pass http://localhost:7777/;

      proxy_http_version 1.1;
      proxy_set_header Host $host;
      proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
      proxy_set_header X-Forwarded-Proto $scheme;

  }

## Adding domain name

- purchased domain name from godaddy
- signup on cloudflare & add a new domain name
- change the nameservers on godaddy and point it to cloudflare
- wait for sometime till your nameservers are updated ~15 minutes
- DNS record: A devtinder.in 98.130.119.215
- Enable SSL for website

## Sending Emails via SES

- Create a IAM user
- Give Access to AmazonSESFullAccess
- Amazon SES: Create an Identity
- Verify your domain name
- Verify an email address identity
- Install AWS SDK - v3
- Code Example https://github.com/awsdocs/aws-doc-sdk-examples/tree/main/javascriptv3/example_code/ses#code-examples
- Setup SesClient
- Access Credentials should be created in IAm under SecurityCredentials Tab
- Add the credentials to the env file
- Write code for SESClient
- Write code for Sending email address
- Make the email dynamic by passing more params to the run function

## Scheduling cron jobs in NodeJS

- Installing node-cron
- Learning about cron expressions syntax - crontab.guru
- Schedule a job
- date-fns
- Find all the unique email Id who have got connection Request in previous day
- Send Email
- Explore queue mechanim to send bulk emails
- Amazon SES Bulk Emails
- Make sendEmail function dynamic
- bee-queue & bull npm packages

## Razorpay Payment Gateway Inegration

- Sign up on Razorpay & complete KYC
- Cerated a UI for premium page
- Creating an API for create order in backend
- added my key and secret in env file
- Intialized Razorpay in utils
- creating order on Razorpay
- create Schema and model
- saved the order in payments collection
- make the API dynamic
- Setup RRazorpay webhook on your live APi
- Ref - https://github.com/razorpay/razorpay-node/tree/master/documents
- Ref - https://razorpay.com/docs/payments/server-integration/nodejs/integration-steps/#integrate-with-razorpay-payment-gateway
- Ref - https://razorpay.com/docs/webhooks/validate-test/
- Ref - https://razorpay.com/docs/webhooks/payloads/payments/
