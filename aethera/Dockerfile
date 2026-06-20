# Aethera — creative-studio parallax-storytelling landing (cinematic video hero).
# Multi-stage: download the source hero video into /public at build time (served
# same-origin), build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t aethera:latest .
#   Run:    docker run --rm -p 8148:80 aethera:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the cinematic hero clip same-origin (spec: looping video background).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4" \
    -o public/aethera.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
