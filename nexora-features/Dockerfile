# Nexora — "Vintage Analog / Retro Film" features site.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t nexora-features:latest .
#   Run:    docker run --rm -p 8206:80 nexora-features:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Download the source footage same-origin so the player never points off-site.
RUN apk add --no-cache curl && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_104605_2700410c-4303-4d44-a368-e1b8c84eca8c.mp4' -o public/nexora-hero.mp4 \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_104731_bfd355f7-1f84-4f81-ad88-52c2bca70bad.mp4' -o public/nexora-clip-1.mp4 \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_104758_e7d78f06-3700-4862-8c9b-595ed447e81a.mp4' -o public/nexora-clip-2.mp4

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
