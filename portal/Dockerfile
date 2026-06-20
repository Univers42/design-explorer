# Portal — developer portal platform site with Interactive Cursor Design.
# Multi-stage: build the Vite/React static bundle (and fetch the hero video),
# then serve it with nginx.
#   Build:  docker build -t portal:latest .
#   Run:    docker run --rm -p 8150:80 portal:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Fetch hero background video at build time so it is served same-origin.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4' \
      -o public/hero.mp4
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
