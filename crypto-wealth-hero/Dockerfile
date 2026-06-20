# Crypto Wealth — Flat Design crypto-investing landing page.
# Multi-stage: download the hero background video same-origin at build time,
# build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t crypto-wealth-hero:latest .
#   Run:    docker run --rm -p 8166:80 crypto-wealth-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip locally (same-origin, no streaming / no broken player).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260417_061226_74f0749c-a22d-42b3-895e-5d6203bc741c.mp4" \
    -o public/hero.mp4

RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
