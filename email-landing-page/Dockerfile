# Aura — AI email client landing page. Style: 3D & Hyperrealism.
# Multi-stage: build the Vite/React bundle, download the hero video, serve via nginx.
#   Build:  docker build -t email-landing-page:latest .
#   Run:    docker run -d -p 8160:80 --name email-landing-page email-landing-page:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Hero/background video downloaded at build time so it is served same-origin.
RUN apk add --no-cache curl \
  && mkdir -p public \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4' -o public/aura-bg.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
