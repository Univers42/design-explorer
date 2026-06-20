# CodeNest — neubrutalist coding-learning platform (HLS video hero).
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t codenest:latest .
#   Run:    docker run --rm -p 8107:80 codenest:latest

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
