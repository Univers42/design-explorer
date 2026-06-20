# Planet Orbit — Modern Dark (Cinema) satellite mission-control site.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t planet-orbit-hero:latest .
#   Run:    docker run --rm -p 8217:80 planet-orbit-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Download the cinematic background video same-origin into /public.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260309_042944_4a2205b7-b061-490a-852b-92d9e9955ce9.mp4' \
    -o public/orbit-bg.mp4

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
