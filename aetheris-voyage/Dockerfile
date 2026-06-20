# Aetheris Voyage — vintage analog / retro-film travel brand landing page.
# Multi-stage: download the looping hero clip into /public at build time, build
# the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t aetheris-voyage:latest .
#   Run:    docker run --rm -p 8149:80 aetheris-voyage:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the looping voyage clip locally (same-origin, no streaming).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4" \
    -o public/voyage.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
