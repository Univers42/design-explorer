# ZENITH — premium SaaS full site, "Minimalist Monochrome".
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t zenith:latest .
#   Run:    docker run -d -p 8142:80 --name zenith zenith:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Download the hero background video (verified 200, video/mp4) into /public so
# it ships same-origin as /zenith-bg.mp4.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_111347_9cf2a2b0-2c10-475b-a132-147a046b4927.mp4' \
      -o public/zenith-bg.mp4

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
