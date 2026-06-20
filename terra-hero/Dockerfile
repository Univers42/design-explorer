# terra-hero — Terminal CLI styled geo-mapping site with mp4 hero video.
# Multi-stage: build the Vite/React static bundle (video baked in same-origin),
# then serve it with nginx.
#   Build:  docker build -t terra-hero:latest .
#   Run:    docker run -d -p 8215:80 --name terra-hero terra-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Bake the hero video into public/ so it is served same-origin (no broken player).
RUN apk add --no-cache curl \
 && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_092310_5c71bab5-63cd-4a95-9390-cc6a1189d553.mp4' -o public/terra.mp4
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
