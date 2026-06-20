# ClearInvoice — invoicing SaaS landing in "Exaggerated Minimalism".
# HLS background video streams directly from Mux (CORS *), with an animated
# CSS-gradient fallback that the video only covers once it fires 'playing'.
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t clearinvoice:latest .
#   Run:    docker run --rm -p 8128:80 clearinvoice:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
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
