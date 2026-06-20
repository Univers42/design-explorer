# Reveal Hero — claymorphism sleep/recovery wearable landing.
# The hero uses a cursor-driven spotlight that "reveals" a hidden image.
# We download that image into /public at build time so it is served
# same-origin (the showpiece never depends on an external host at runtime).
#   Build:  docker build -t reveal-hero:latest .
#   Run:    docker run --rm -p 8163:80 reveal-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
# Reveal image (BG_IMAGE_2 from the spec), hosted locally as /reveal.webp.
RUN mkdir -p public && curl -fsSL \
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260512_012949_6b24738e-6e5f-4b6f-93d7-5772f4d32285.png&w=1280&q=85" \
    -o public/reveal.webp \
  && [ -s public/reveal.webp ]
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
