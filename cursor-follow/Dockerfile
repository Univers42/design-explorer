# Cursor Follow — Swiss Modernism 2.0 landing for a mouse-scrub motion engine.
# Multi-stage: build the Vite/React bundle (downloading the hero mp4 same-origin),
# then serve the static output with nginx.
#   Build:  docker build -t cursor-follow:latest .
#   Run:    docker run --rm -p 8189:80 cursor-follow:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Fetch the hero video into /public so it ships same-origin (no CORS / hotlink risk).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_095441_eb28d7e5-72cf-4336-a4cd-543f46f4ff20.mp4' \
    -o public/scrub.mp4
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
