# Sync AI — Bauhaus landing (geometric primary blocking, hard offset shadows).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t stellar-ai-v2-hero:latest .
#   Run:    docker run --rm -p 8207:80 stellar-ai-v2-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Download the hero background video same-origin AFTER copy so it is not clobbered
# (verified HTTP 200, video/mp4). If the fetch fails the CSS gradient fallback shows.
RUN mkdir -p public \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260330_153826_e9005cf7-a1c7-4c7d-886f-fea22d644a9c.mp4' -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
