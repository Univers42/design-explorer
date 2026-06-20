# VOLT — premium sneaker landing page.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t nike-premium:latest .
#   Run:    docker run --rm -p 8103:80 nike-premium:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Hero video: download at build so it is served same-origin (/hero.mp4).
# Verified reachable (HTTP 200) before build; if it ever fails the build
# still succeeds and the animated-gradient fallback covers the hero.
RUN apk add --no-cache curl && mkdir -p public && \
    (curl -fsSL "https://videos.pexels.com/video-files/5319099/5319099-hd_1920_1080_25fps.mp4" -o public/hero.mp4 || echo "hero video unavailable; using gradient fallback")
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
