# Postmark Forge — skeuomorphic email-marketing landing (leather/brass/wood).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t design-rocket-email:latest .
#   Run:    docker run --rm -p 8155:80 design-rocket-email:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Pull the hero loop video same-origin so the player never breaks.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260419_064822_f120e48a-d545-45dd-a02d-facb07829888.mp4' \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
