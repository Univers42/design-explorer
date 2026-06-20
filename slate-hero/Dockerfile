# Slate — motion-driven SaaS hero (full-bleed generative video background).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t slate-hero:latest .
#   Run:    docker run -d -p 8169:80 --name slate-hero slate-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Download the hero video same-origin so the player never points at a 3rd party.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260425_081506_cfddbdab-90d5-49b8-aa1a-8f52de33d335.mp4' \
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
