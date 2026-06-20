# Orbit — Community CTA landing (Hero-Centric Design).
# Multi-stage: download the hero background video into /public at build time so
# it is served same-origin, build the Vite/React bundle, then serve with nginx.
#   Build:  docker build -t community-cta:latest .
#   Run:    docker run --rm -p 8172:80 community-cta:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip locally (same-origin, no streaming, no broken player).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_101827_abebfeec-f243-466b-b494-7f6814c0fbbf.mp4" \
    -o public/community.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
