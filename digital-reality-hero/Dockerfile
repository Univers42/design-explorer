# Nimbus — "Create your digital reality" landing in Soft UI Evolution.
# Multi-stage: download the hero clip into /public at build time (same-origin),
# build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t digital-reality-hero:latest .
#   Run:    docker run --rm -p 8171:80 digital-reality-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip locally (spec video, served same-origin).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_212252_7d25a6d2-cf7f-465c-9bd1-a1496112806e.mp4" \
    -o public/digital-reality.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
