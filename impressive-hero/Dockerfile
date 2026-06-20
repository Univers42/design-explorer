# impressive-hero — Retro-Futurism (synthwave/cyberpunk) hero site.
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t impressive-hero:latest .
#   Run:    docker run --rm -p 8165:80 impressive-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the hero video at build time so it is served same-origin.
RUN apk add --no-cache curl \
 && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_084718_72a17915-4964-4059-afcd-22d59399b72e.mp4' -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
