# VISUAL — kinetic typography creative studio site.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t visual:latest .
#   Run:    docker run --rm -p 8131:80 visual:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the hero reel into public/ so it is served same-origin.
RUN apk add --no-cache curl \
  && mkdir -p public \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_080827_a9e5ad52-b6ee-4e79-b393-d936f179cfd7.mp4' -o public/hero-reel.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
