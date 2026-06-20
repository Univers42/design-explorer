# Stellar Launch — Launchex Awards landing (Claymorphism, video hero).
# Multi-stage: download the hero clip into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t stellar-launch:latest .
#   Run:    docker run --rm -p 8225:80 stellar-launch:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero video locally (same-origin, no streaming dependency).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_151648_2bdfbd1c-6bde-4f5d-a967-f57cbced97f6.mp4" \
    -o public/stellar.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
