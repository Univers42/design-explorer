# Railroad.ai — STYLE: "3D Product Preview".
# Interactive CSS-3D control unit (drag-to-spin, zoom, material switch, hotspots)
# on a neutral studio canvas, with ambient field footage downloaded at build.
#   Build:  docker build -t railroad-ai-hero:latest .
#   Run:    docker run --rm -p 8202:80 railroad-ai-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# fetch the ambient field-footage video same-origin (spec-provided URL, verified 200)
RUN apk add --no-cache curl && mkdir -p public && \
    curl -fsSL 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260317_100335_dc625816-c3c1-4b00-b93e-4cb301cf5ea5.mp4' \
    -o public/field.mp4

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
