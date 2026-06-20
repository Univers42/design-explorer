# Bloom — friendly AI plant & floral design companion (Claymorphism).
# Multi-stage: download the looping hero video into /public at build time, build
# the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t bloom-ai:latest .
#   Run:    docker run --rm -p 8109:80 bloom-ai:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the looping floral hero clip same-origin (spec: full-screen video bg).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4" \
    -o public/bloom.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
