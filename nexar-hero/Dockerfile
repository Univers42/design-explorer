# Nexar — glassmorphism workspace landing (fullscreen looping video hero).
# Multi-stage: download the source video into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t nexar-hero:latest .
#   Run:    docker run --rm -p 8220:80 nexar-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the looping background clip same-origin (spec: fullscreen looping mp4 bg).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_054410_6b17f7f9-d11e-44f1-90b0-75ee563d1971.mp4" \
    -o public/nexar.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
