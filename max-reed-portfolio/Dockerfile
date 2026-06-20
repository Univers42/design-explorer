# Max Reed Portfolio — Cyberpunk UI personal portfolio (bento grid + neon HUD).
# Multi-stage: build the Vite/React static bundle (downloading bg videos same-origin),
# then serve it with nginx.
#   Build:  docker build -t max-reed-portfolio:latest .
#   Run:    docker run --rm -p 8179:80 max-reed-portfolio:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Fetch background videos at build time so they are served same-origin (no CORS/hotlink).
RUN apk add --no-cache curl && mkdir -p public \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_150203_44a5bd32-516a-47ce-a077-8acbf9aa8991.mp4' -o public/bg-grid.mp4 \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154543_d5b83fc1-9cea-44f3-b5e8-8f325935211a.mp4' -o public/bg-raised.mp4 \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_153148_d7a3e1dd-e5d0-4ce6-8306-00d7522ecc44.mp4' -o public/bg-software.mp4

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
