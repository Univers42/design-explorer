# Atria — Automation Machines landing, Material You (MD3) tonal design.
# Multi-stage: build the Vite/React static bundle, then serve it with nginx.
#   Build:  docker build -t automation-machines-hero:latest .
#   Run:    docker run --rm -p 8213:80 automation-machines-hero:latest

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
