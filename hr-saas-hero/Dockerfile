# Peoplekit — HR SaaS hero, Exaggerated Minimalism.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t hr-saas-hero:latest .
#   Run:    docker run --rm -p 8186:80 hr-saas-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# Download the hero background video into public/ (verified 200, ~5MB mp4).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260302_085640_276ea93b-d7da-4418-a09b-2aa5b490e838.mp4' \
    -o public/hero.mp4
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
