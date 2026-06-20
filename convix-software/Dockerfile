# Convix — PR-agency SaaS, "Feature-Rich Showcase" style.
# Multi-stage: download the hero background clip into /public at build time, build
# the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t convix-software:latest .
#   Run:    docker run --rm -p 8154:80 convix-software:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero background video same-origin (spec provides a CloudFront mp4).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_064411_9e9d7f84-9277-41f4-ab10-59172d89e6be.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
