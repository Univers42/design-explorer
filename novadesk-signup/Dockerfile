# NovaDesk — Spatial UI (VisionOS) sign-up site.
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t novadesk-signup:latest .
#   Run:    docker run --rm -p 8192:80 novadesk-signup:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the hero background video same-origin (verified 200, ~16MB mp4).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_191911_e7dc783e-a580-4974-8971-9796ecffd3bd.mp4' \
    -o public/nova-bg.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
