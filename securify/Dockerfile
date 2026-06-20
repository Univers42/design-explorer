# securify — data-security SaaS site, "Tactile Digital / Deformable UI" style.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t securify:latest .
#   Run:    docker run --rm -p 8145:80 securify:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the hero background video same-origin (verified HTTP 200, video/mp4).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_063509_7d167302-4fd4-480b-8260-18ab572333d4.mp4' \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
