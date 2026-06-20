# MAISON ÉCLAT — luxury editorial fashion ecommerce (Editorial Grid / Magazine).
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t luxury-ecomm:latest .
#   Run:    docker run --rm -p 8143:80 luxury-ecomm:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Download the editorial runway videos into public/ (verified 200, same-origin).
RUN apk add --no-cache curl && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_112022_cddf2487-4ffe-45b6-ba4c-99ab79003cc5.mp4' -o public/runway-1.mp4 \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_175400_b46d1cd2-2050-45e2-9d13-b9c0bacb16b3.mp4' -o public/runway-2.mp4 \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_182440_671605c8-2ed8-4507-a4cb-a62a8f61316f.mp4' -o public/runway-3.mp4

COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
