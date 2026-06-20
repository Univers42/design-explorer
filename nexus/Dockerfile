# Nexus — enterprise IT solutions landing ("Dimensional Layering" style).
# Multi-stage: download the hero video same-origin at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t nexus:latest .
#   Run:    docker run --rm -p 8140:80 nexus:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
# tailwindcss v4 -> lightningcss needs the musl-specific native binary on alpine;
# npm's optional-dep resolution can miss it, so install it explicitly.
RUN npm install --no-save lightningcss-linux-x64-musl@1.32.0 @tailwindcss/oxide-linux-x64-musl@4.3.1 || true
COPY . .
# Host the hero clip locally (same-origin, no cross-origin streaming).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_065810_0098b193-498c-4d26-9abd-5db8bf4fb479.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
