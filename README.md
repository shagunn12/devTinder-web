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
- Nginx config
  - server name http://44.203.22.226/
  - location /api/ {
    proxy_pass http://localhost:7777/;

        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

    }
