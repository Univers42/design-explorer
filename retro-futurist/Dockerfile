# Mainframe — retro-futurist neon creative agency site (mouse-scrub cinematic hero).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t retro-futurist:latest .
#   Run:    docker run --rm -p 8100:80 retro-futurist:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Pull the cinematic hero clip same-origin so the scrub player is never broken.
RUN apk add --no-cache curl \
 && mkdir -p public \
 && curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4" -o public/hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
