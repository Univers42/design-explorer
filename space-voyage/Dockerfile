# Space Voyage — "Nature Distilled" earthbound space-travel landing.
# Multi-stage: download the cinematic hero clip into /public at build time,
# build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t space-voyage:latest .
#   Run:    docker run --rm -p 8198:80 space-voyage:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip same-origin (spec gives a verified 200 mp4 URL).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_115329_5e00c9c5-4d69-49b7-94c3-9c31c60bb644.mp4" \
    -o public/voyage.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
