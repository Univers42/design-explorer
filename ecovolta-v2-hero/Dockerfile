# EcoVolta V2 — "closer" AI sales-agent landing, signature style: Micro-interactions.
# HLS hero video is streamed client-side (hls.js) from Mux with an animated
# CSS-gradient fallback, so nothing is baked in at build time.
#   Build:  docker build -t ecovolta-v2-hero:latest .
#   Run:    docker run --rm -p 8170:80 ecovolta-v2-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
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
