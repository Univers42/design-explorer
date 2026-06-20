# SPEAKUP — Pixel Art venture-studio landing.
# Multi-stage: download the hero video into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t speakup-venture-hero:latest .
#   Run:    docker run --rm -p 8191:80 speakup-venture-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip same-origin (spec: full-cover background video, no overlay).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_150921_27df94bd-d1e3-4440-9f55-314c4611902b.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
