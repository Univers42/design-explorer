# Scribblepost — hand-drawn social media post generator (Sketch Hand-Drawn style).
# Multi-stage: download the hero video into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t social-media-posts-hero:latest .
#   Run:    docker run --rm -p 8214:80 social-media-posts-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero post video same-origin (spec card 1 clip).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260407_080531_1fe9b14c-9396-4b78-9372-42f4ddbd74c7.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
