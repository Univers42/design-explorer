# Orbit Engineers — space engineering consultancy, cinematic 3-section landing.
# Interactive Cursor Design style. Three full-screen background videos are
# downloaded same-origin at build time so the player never breaks at runtime.
#   Build:  docker build -t orbit-engineers:latest .
#   Run:    docker run --rm -p 8199:80 orbit-engineers:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the three orbit clips locally (same-origin, no streaming, no broken player).
RUN mkdir -p public && \
    curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_190803_f5595254-156c-4d10-ad09-51a56eb4bc1e.mp4" -o public/orbit-0.mp4 && \
    curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_204728_2dbcd1c4-63bc-4779-b06c-b7e2d5788ea7.mp4" -o public/orbit-1.mp4 && \
    curl -fsSL "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_210050_14d4d9cf-782b-4f6f-9764-08d793cf427c.mp4" -o public/orbit-2.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
