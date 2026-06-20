# SkyElite — Private Jets landing (Feature-Rich Showcase, full-screen video hero).
# Multi-stage: download the hero clip into /public at build time (same-origin),
# build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t skyelite-hero:latest .
#   Run:    docker run --rm -p 8236:80 skyelite-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip locally so the video element is served same-origin.
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4" \
    -o public/skyelite-hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
