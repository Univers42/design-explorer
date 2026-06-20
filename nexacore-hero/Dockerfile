# NexaCore — skeuomorphic infrastructure-ops control deck (mp4 video hero).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t nexacore-hero:latest .
#   Run:    docker run --rm -p 8167:80 nexacore-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the hero video so it is served same-origin (verified HTTP 200, video/mp4).
RUN apk add --no-cache curl \
    && mkdir -p public \
    && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_115655_b4d9cd77-feed-43cd-a198-af78ebdf1f7a.mp4' -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
