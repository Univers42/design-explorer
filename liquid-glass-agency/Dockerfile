# LUMA — AI Web Design Agency (liquid-glass, dark, cinematic).
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t liquid-glass-agency:latest .
#   Run:    docker run --rm -p 8097:80 liquid-glass-agency:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

RUN apk add --no-cache curl

COPY package.json ./
RUN npm install
COPY . .

# Download the cinematic hero video at build time so it is served same-origin.
# Done after COPY so the host filesystem cannot clobber it. Build still
# succeeds if the asset is unreachable (UI falls back to an animated gradient).
RUN mkdir -p public \
  && (curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" -o public/hero.mp4 \
  || echo "hero.mp4 download skipped")

RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
