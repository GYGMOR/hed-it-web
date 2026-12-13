# Stage 1: Build – Next.js statischer Export nach /app/out
FROM node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Ausliefern mit Caddy (API/Uploads gehen ans ERP-Backend, siehe Caddyfile)
FROM caddy:2-alpine
COPY --from=build /app/out /usr/share/caddy
COPY Caddyfile /etc/caddy/Caddyfile
EXPOSE 80
