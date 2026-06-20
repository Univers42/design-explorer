# Asme — Aurora UI hero site (full-screen looping background video + liquid glass).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t asme-hero:latest .
#   Run:    docker run --rm -p 8226:80 asme-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Download the hero background video same-origin (spec-provided, verified 200 / video/mp4).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4' \
    -o public/hero.mp4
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
