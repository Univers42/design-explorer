# Bionova — hero-centric biotech consulting landing.
# HLS hero videos are streamed client-side from Mux via hls.js (CORS-open),
# with an animated CSS-gradient fallback shown until playback fires.
#   Build:  docker build -t bionova-hero:latest .
#   Run:    docker run --rm -p 8234:80 bionova-hero:latest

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
