# Lumina — glassmorphic SaaS site with an immersive video background + liquid-glass footer.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t lumina:latest .
#   Run:    docker run --rm -p 8110:80 lumina:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Fetch the immersive background video at build time and serve it same-origin.
RUN apk add --no-cache curl \
  && mkdir -p public \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_114316_1c7889ad-2885-410e-b493-98119fee0ddb.mp4' \
       -o public/lumina-bg.mp4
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
