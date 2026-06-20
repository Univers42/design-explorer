# Script — minimal workflow SaaS, Bento Box Grid style.
# Multi-stage: download hero video, build the Vite/React bundle, serve via nginx.
#   Build:  docker build -t minimal-workflow-saas:latest .
#   Run:    docker run --rm -p 8177:80 minimal-workflow-saas:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Fetch the hero background video at build time so it is served same-origin.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_064035_ff2947db-c2f5-47e4-818d-0e985c6ea0fc.mp4' \
    -o public/hero.mp4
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
