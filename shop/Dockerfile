# Wild Daisy Fragrances — botanical perfume landing (Organic Biophilic).
# Multi-stage: download the source videos into /public at build time, build the
# Vite/React static bundle, then serve it with nginx (same-origin video).
#   Build:  docker build -t shop:latest .
#   Run:    docker run --rm -p 8180:80 shop:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the section videos locally (same-origin, no hotlinking / no broken players).
RUN mkdir -p public && \
    curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_142713_322c5ac5-8a5d-413b-be68-4a0e82014264.mp4" -o public/hero.mp4 && \
    curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_151802_1bbf9a81-a7cb-4be1-b858-f1cd92b62b96.mp4" -o public/scent.mp4 && \
    curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_151818_65bb22c5-33ae-4e23-85ea-0a3dd89957c2.mp4" -o public/wild.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
