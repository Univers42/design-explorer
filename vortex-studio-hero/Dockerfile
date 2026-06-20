# Vortex Studio — 3D & Hyperrealism design-studio portfolio.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t vortex-studio-hero:latest .
#   Run:    docker run --rm -p 8222:80 vortex-studio-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Pull the showcase GIFs same-origin so we never hotlink / show broken images.
RUN apk add --no-cache curl && mkdir -p public/showcase && \
    curl -fsSL 'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif'      -o public/showcase/space-voyage.gif && \
    curl -fsSL 'https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif'  -o public/showcase/portfolio-cosmic.gif && \
    curl -fsSL 'https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif'           -o public/showcase/velorah.gif && \
    curl -fsSL 'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif'              -o public/showcase/asme.gif && \
    curl -fsSL 'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif'    -o public/showcase/transform-data.gif && \
    curl -fsSL 'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif'           -o public/showcase/aethera.gif && \
    curl -fsSL 'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif'        -o public/showcase/orbit-web3.gif && \
    curl -fsSL 'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif'            -o public/showcase/nexora.gif
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
