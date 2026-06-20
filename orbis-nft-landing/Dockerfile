# Orbis NFT — "Executive Dashboard" themed NFT collection landing.
# Multi-stage: build the Vite/React static bundle (downloading the two
# CloudFront video backgrounds so they're served same-origin), then nginx.
#   Build:  docker build -t orbis-nft-landing:latest .
#   Run:    docker run --rm -p 8211:80 orbis-nft-landing:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Pull the two background videos into public/ so they ship same-origin.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4' -o public/hero.mp4 && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4' -o public/about.mp4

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
