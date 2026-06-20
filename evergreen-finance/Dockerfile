# Evergreen Finance — anti-polish / raw-aesthetic fintech landing (boomerang video hero).
# Multi-stage: download the source video into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t evergreen-finance:latest .
#   Run:    docker run --rm -p 8196:80 evergreen-finance:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the boomerang clip locally (spec: capture frames same-origin, no streaming).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_070729_32a7eb4e-d6e2-4571-badc-91b4dab1ecbe.mp4" \
    -o public/boomerang.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
