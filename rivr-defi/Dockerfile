# RIVR — Cyberpunk DeFi protocol landing (mp4 video hero).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t rivr-defi:latest .
#   Run:    docker run --rm -p 8104:80 rivr-defi:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Download the hero video same-origin (verified HTTP 200, video/mp4).
RUN apk add --no-cache curl \
 && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260428_193507_4286c423-2fd9-4efd-92bd-91a939453fc1.mp4' \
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
