# Velorah — creative digital agency site, "Aurora UI" style with cinematic video hero.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t velorah:latest .
#   Run:    docker run --rm -p 8105:80 velorah:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the hero video into public/ so it is served same-origin (avoids CORS / hotlink issues).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4' \
    -o public/aurora-hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
