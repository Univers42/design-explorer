# Kresna — sales-automation SaaS, Neubrutalist landing + signature footer.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t kresna-footer:latest .
#   Run:    docker run --rm -p 8176:80 kresna-footer:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Download the footer background video (verified 200, video/mp4) so it is served same-origin.
RUN apk add --no-cache curl \
 && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4' -o public/footer.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
