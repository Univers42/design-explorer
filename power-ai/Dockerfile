# Power AI — Conversion-Optimized AI power-tool SaaS landing page.
# Multi-stage: build the Vite/React static bundle (downloading the hero video
# into public/ so it is served same-origin), then serve it with nginx.
#   Build:  docker build -t power-ai:latest .
#   Run:    docker run --rm -p 8151:80 power-ai:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Pull the hero background video at build time -> served same-origin from /assets-like public root.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4' \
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
