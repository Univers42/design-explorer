# NeoVision — next-gen tech vision product landing (dark, OLED, video hero).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t neovision:latest .
#   Run:    docker run --rm -p 8101:80 neovision:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Fetch the hero background video at build time so it is served same-origin.
RUN apk add --no-cache curl \
  && mkdir -p public \
  && curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131232_feeda0b7-d00d-4bfa-a9d5-5d38648a4214.mp4" -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
