# Forma AI — SaaS Pricing Flow (Trust & Authority style).
# Multi-stage: download the hero clip into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t saas-pricing-flow:latest .
#   Run:    docker run --rm -p 8209:80 saas-pricing-flow:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip locally (same-origin, no streaming) for the boomerang bg.
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
