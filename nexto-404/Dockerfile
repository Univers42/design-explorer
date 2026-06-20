# Nexto 404 — neumorphic "page not found" experience + soft-UI marketing site.
# Multi-stage: build the Vite/React static bundle, then serve with nginx.
#   Build:  docker build -t nexto-404:latest .
#   Run:    docker run --rm -p 8219:80 nexto-404:latest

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
