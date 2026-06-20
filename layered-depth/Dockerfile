# Qelora — "Layered Depth" architecture studio (dark, editorial).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t layered-depth:latest .
#   Run:    docker run -d -p 8094:80 --name layered-depth layered-depth:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Fetch verified Cloudinary media at build time so they are served same-origin
# (no runtime cross-origin dependency, graceful CSS fallbacks remain behind them).
RUN apk add --no-cache curl && mkdir -p public \
 && curl -fsSL "https://res.cloudinary.com/dy5er7kv5/video/upload/q_auto/f_auto/v1779808200/bg-video_xsmysw.mp4" -o public/hero-bg.mp4 \
 && curl -fsSL "https://res.cloudinary.com/dy5er7kv5/video/upload/q_auto/f_auto/v1779835701/bg-2-video_sgbpqt.mp4" -o public/section2-bg.mp4 \
 && curl -fsSL "https://res.cloudinary.com/dy5er7kv5/image/upload/q_auto/f_auto/v1779854565/slab_v1_kb4vqk.png" -o public/slab.png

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
