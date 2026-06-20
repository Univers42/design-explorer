# VEX — bold ventures studio, "Anti-Polish / Raw Aesthetic" with a raw video hero.
# Multi-stage: download the hero video into /public at build time (served
# same-origin), build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t vex-ventures:latest .
#   Run:    docker run --rm -p 8144:80 vex-ventures:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip locally (spec: raw full-screen video, no overlay).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" \
    -o public/vex-hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
