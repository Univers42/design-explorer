# Aurora Onboard — Y2K-aesthetic onboarding / sign-up site.
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t aurora-onboard:latest .
#   Run:    docker run --rm -p 8178:80 aurora-onboard:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Download the hero background video same-origin so the player never breaks.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_081238_406ed0e3-5d83-436e-a512-0bbff7ec5b95.mp4' \
    -o public/aurora-hero.mp4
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
