# Finlytic — Scholarly Academia AI-agent landing.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t finlytic-hero:latest .
#   Run:    docker run --rm -p 8216:80 finlytic-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Fetch the hero background video same-origin (verified HTTP 200, ~7.9MB mp4).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260215_121759_424f8e9c-d8bd-4974-9567-52709dfb6842.mp4' \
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
