# Stage 1: Build aplikasi React
FROM node:20-alpine AS builder
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Sajikan hasil build menggunakan Nginx
FROM nginx:alpine
# Copy hasil build dari stage builder ke folder static Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy konfigurasi Nginx agar mendukung routing SPA (React Router)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
