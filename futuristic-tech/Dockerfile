# NOVA//DRIVE — retro-futurist tech product site (synthwave video hero).
# Multi-stage: download the source hero video same-origin at build time, build
# the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t futuristic-tech:latest .
#   Run:    docker run --rm -p 8147:80 futuristic-tech:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the cinematic hero clip locally (same-origin, no streaming).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
