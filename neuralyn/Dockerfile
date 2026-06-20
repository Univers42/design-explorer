# Neuralyn — neural AI analytics SaaS landing (Gradient Mesh / Aurora Evolved).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t neuralyn:latest .
#   Run:    docker run --rm -p 8115:80 neuralyn:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Download the hero dashboard video same-origin (verified 200 / video/mp4).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4' \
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
