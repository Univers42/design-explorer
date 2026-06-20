# DesignPro — E-Ink / Paper product-design academy landing.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t designpro:latest .
#   Run:    docker run --rm -p 8152:80 designpro:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Fetch the hero background video same-origin (verified 200, video/mp4, ~7.4MB).
RUN apk add --no-cache curl && mkdir -p public \
    && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4' -o public/hero.mp4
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
