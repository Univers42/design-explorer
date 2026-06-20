# Prosthetics Hero — Data-Dense Dashboard product site.
# Multi-stage: build the Vite/React bundle, then serve with nginx.
#   Build:  docker build -t prosthetics-hero:latest .
#   Run:    docker run --rm -p 8210:80 prosthetics-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Hero ambient video (verified 200, ~2.7MB) downloaded same-origin.
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4' \
    -o public/limb.mp4
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
