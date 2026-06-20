FROM node:20-alpine AS build
WORKDIR /app
RUN apk add --no-cache curl
COPY package.json ./
RUN npm install
COPY . .
RUN mkdir -p public/v86 \
 && curl -fsSL -o public/v86/libv86.js   https://cdn.jsdelivr.net/npm/v86@0.5.373/build/libv86.js \
 && curl -fsSL -o public/v86/v86.wasm    https://cdn.jsdelivr.net/npm/v86@0.5.373/build/v86.wasm \
 && curl -fsSL -o public/v86/seabios.bin https://cdn.jsdelivr.net/npm/v86/bios/seabios.bin \
 && curl -fsSL -o public/v86/vgabios.bin https://cdn.jsdelivr.net/npm/v86/bios/vgabios.bin \
 && curl -fsSL -o public/v86/linux.iso   https://raw.githubusercontent.com/copy/images/master/linux.iso
RUN npm run build
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx","-g","daemon off;"]
