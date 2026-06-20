# Taskora — Swiss-minimalist SaaS hero (grid + whitespace + single accent).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t taskora-saas-hero:latest .
#   Run:    docker run --rm -p 8218:80 taskora-saas-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the background hero video same-origin (spec-provided, verified 200).
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260201_052917_7fc4e418-3123-40bf-b5ba-394c28eb4b3a.mp4' \
    -o public/taskora-hero.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
