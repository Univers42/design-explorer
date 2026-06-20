# Vitara — healthcare AI landing in the "Soft UI Evolution" style.
# Multi-stage: download the source hero video same-origin at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t vitara-hero:latest .
#   Run:    docker run --rm -p 8233:80 vitara-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the cinematic hero clip locally (same-origin, no streaming, no broken player).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_134434_5de46cb4-38e7-42a6-a8bc-6e62b2fd6c7b.mp4" \
    -o public/vitara.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
