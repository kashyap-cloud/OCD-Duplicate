# ---- Stage 1: Build the React App ----
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm i
COPY . .
RUN npm run build

# ---- Stage 2: Production Runtime ----
FROM node:20-alpine

# Install Nginx and wget
RUN apk add --no-cache nginx wget

WORKDIR /app

# Install only production dependencies for the server
COPY package*.json ./
RUN npm ci --omit=dev

COPY server.js ./
COPY start.sh ./
RUN chmod +x ./start.sh

# Copy built React app to Nginx html directory under the slug
COPY --from=builder /app/dist /usr/share/nginx/html/ocd_moments

# Nginx config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY vite-nginx.conf /etc/nginx/conf.d/nginx.conf

EXPOSE 80

CMD ["/app/start.sh"]
