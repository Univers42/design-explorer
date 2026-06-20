# Viktor Portfolio — Conversion-Optimized architect / React-engine landing.
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t viktor-portfolio:latest .
#   Run:    docker run --rm -p 8235:80 viktor-portfolio:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the hero/showcase videos at build time so they are served same-origin.
RUN apk add --no-cache curl && mkdir -p public \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260304_101127_49ce07b7-f19a-4882-b19c-1d2a27d97ac3.mp4' -o public/hero.mp4 \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260304_102019_f84678ca-ffe7-49a5-895a-75ac1f71ad46.mp4' -o public/engine.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
