# guardnet — privacy / network-protection landing (mp4 video backgrounds).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t guardnet:latest .
#   Run:    docker run --rm -p 8102:80 guardnet:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Pull the hero / security background videos same-origin so the player is never
# pointed at an external host that might expire or block hotlinking.
RUN apk add --no-cache curl && mkdir -p public \
 && curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260421_074215_f4339e1c-0b1a-4f60-98b2-90e3d7840cb7.mp4" -o public/hero.mp4 \
 && curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260421_072418_508a7d2e-396d-4f6f-9d42-ec920fcf7755.mp4" -o public/security.mp4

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
