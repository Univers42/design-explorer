# Halo — USD stablecoin landing (Liquid Glass). MP4 hero video baked in at build.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t halo-usd:latest .
#   Run:    docker run --rm -p 8111:80 halo-usd:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Bake the hero video into /public so it is served same-origin from /assets-like path.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4' -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
