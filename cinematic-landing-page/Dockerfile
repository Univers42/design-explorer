# VANTA — cinematic OLED landing page.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t cinematic-landing-page:latest .
#   Run:    docker run --rm -p 8162:80 cinematic-landing-page:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Download the three cinematic hero reels same-origin (verified HTTP 200).
RUN apk add --no-cache curl && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260515_113235_88e0d62e-8103-40c1-948e-f0a4f886ffd1.mp4' -o public/reel-1.mp4 \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260515_114315_ee3663e6-bd79-41b4-9e5b-0fae62827eb9.mp4' -o public/reel-2.mp4 \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260515_114559_dca18b14-90f5-47c4-8a84-3cbae9bd8a0c.mp4' -o public/reel-3.mp4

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
