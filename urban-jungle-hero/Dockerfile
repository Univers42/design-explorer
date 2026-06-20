# Urban Jungle — scroll-driven OLED dark hero (HLS video + Dirtyline display font).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t urban-jungle-hero:latest .
#   Run:    docker run --rm -p 8224:80 urban-jungle-hero:latest

# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# Fetch the custom display font + a poster still so they ship same-origin.
RUN apk add --no-cache curl \
  && mkdir -p public \
  && curl -fsSL 'https://dirtylinestudio.com/wp-content/uploads/2022/05/Dirtyline-36daysoftype-2022.woff2' \
       -o public/Dirtyline-36daysoftype-2022.woff2
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
