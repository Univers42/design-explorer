# PULSE — vibrant, block-based conference dashboard (static SPA).
# Multi-stage: build the Vite/React bundle, download the hero video, serve via nginx.
#   Build:  docker build -t dashboard:latest .
#   Run:    docker run -d -p 8161:80 --name dashboard dashboard:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Download the looping hero video same-origin (verified 200, video/mp4).
RUN apk add --no-cache curl && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260514_102933_4e8f73b5-775a-4179-b2fb-472f59063dcd.mp4' -o public/hero.mp4
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
