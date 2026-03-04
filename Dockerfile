# Stage 1: Build
FROM node:18-alpine as builder

# Cài pnpm
RUN npm install -g pnpm

WORKDIR /app

# Copy file package trước để tận dụng cache
COPY package.json pnpm-lock.yaml ./

# Cài dependencies
RUN pnpm install --frozen-lockfile

# Copy toàn bộ code và build
COPY . .
RUN pnpm run build

# Stage 2: Chạy Nginx
FROM nginx:alpine
# Copy folder 'dist' vừa build được sang folder html của nginx
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
