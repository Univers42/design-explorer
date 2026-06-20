# COGNITRA — AI-native automation platform landing.
# Style: AI-Native UI (minimal chrome, conversational, streaming text, typing
# indicators, AI-purple accent, context cards). Fixed background video is
# downloaded same-origin at build time so the player is never broken.
#   Build:  docker build -t ai-automation:latest .
#   Run:    docker run --rm -p 8112:80 ai-automation:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Host the ambient AI background clip locally (same-origin, no broken player).
RUN mkdir -p public && curl -fsSL \
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260514_135830_bb6491d1-9b66-4aec-9722-13b4dfe3fb46.mp4" \
    -o public/agent.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
