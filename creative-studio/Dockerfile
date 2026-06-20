# Creative Studio — Parallax Storytelling agency site (full-screen video hero).
# Multi-stage: download the hero video into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t creative-studio:latest .
#   Run:    docker run --rm -p 8188:80 creative-studio:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip same-origin (spec: full-screen autoplaying looping muted bg).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
