# micro — Waitlist Hero (boomerang video on canvas).
# Multi-stage: download the source video into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t waitlist-hero:latest .
#   Run:    docker run --rm -p 8089:80 waitlist-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the boomerang clip locally (spec: do not stream from CloudFront at runtime).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_071134_9cc2f2d8-a599-4a73-8c89-6eb4af170352.mp4" \
    -o public/boomerang.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
