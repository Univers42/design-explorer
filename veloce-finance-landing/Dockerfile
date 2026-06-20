# Veloce Finance — fintech payments landing (micro-interactions style).
# Multi-stage: download the hero video same-origin at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t veloce-finance-landing:latest .
#   Run:    docker run --rm -p 8232:80 veloce-finance-landing:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip same-origin (no external streaming, no broken player).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_154629_a31a2372-bd54-4f7e-ac9b-21246141a664.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
