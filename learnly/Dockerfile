# Learnly — Storytelling-Driven online learning platform (static React/Vite).
# Multi-stage: build the bundle with node, serve with nginx.
#   Build:  docker build -t learnly:latest .
#   Run:    docker run --rm -p 8129:80 learnly:latest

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
