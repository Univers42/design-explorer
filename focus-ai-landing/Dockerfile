# Focus AI — Motion-Driven AI focus-companion landing page.
# Hero + section MP4s are downloaded at build time so they're served same-origin
# (no broken cross-origin players); the Mux HLS stream streams live with an
# animated-gradient fallback until it fires 'playing'.
#   Build:  docker build -t focus-ai-landing:latest .
#   Run:    docker run --rm -p 8231:80 focus-ai-landing:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Pull the MP4 backgrounds into public/ so Vite ships them with the bundle.
RUN apk add --no-cache curl && mkdir -p public \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4' -o public/hero.mp4 \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4' -o public/feature.mp4 \
  && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_074215_04640ca7-042c-45d6-bb56-58b1e8a42489.mp4' -o public/cta.mp4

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
