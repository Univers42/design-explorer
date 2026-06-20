# Datablock — "Transform Data Quickly" vibrant & block-based hero.
# Multi-stage: download the hero clip into /public at build time, build the
# Vite/React static bundle, then serve it with nginx (same-origin video).
#   Build:  docker build -t transform-data-hero:latest .
#   Run:    docker run --rm -p 8223:80 transform-data-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip locally so the JS fade system plays same-origin.
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260329_050842_be71947f-f16e-4a14-810c-06e83d23ddb5.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
