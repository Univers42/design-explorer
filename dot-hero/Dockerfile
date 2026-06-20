# dot. — "Feature-Rich Showcase" landing for an anonymous one-message-a-day app.
# Multi-stage: download the spec's hero clip into /public at build time, build the
# Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t dot-hero:latest .
#   Run:    docker run -d -p 8174:80 --name dot-hero dot-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the hero clip same-origin (spec gives an exact CloudFront URL).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_054418_a6d194f0-ac86-4df9-abe5-ded73e596d7c.mp4" \
    -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
