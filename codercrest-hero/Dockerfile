# CoderCrest — AI-Native talent-intelligence site (HLS hero + circular human/AI video chips).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t codercrest-hero:latest .
#   Run:    docker run --rm -p 8182:80 codercrest-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Pull the two CloudFront clips into public/ so they're served same-origin.
RUN apk add --no-cache curl && mkdir -p public \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_090051_64ea5059-da6b-492b-a171-aa7ecc767dc3.mp4' -o public/human.mp4 \
 && curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_093237_ff0ddc63-c068-4e29-96da-fdd0e40af133.mp4' -o public/ai.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
