FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build


FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Copy the static files from the builder stage
# We copy to both the root and the new slug subdirectory
COPY --from=builder /app/dist /usr/share/nginx/html/
RUN mkdir -p /usr/share/nginx/html/one_thing_out && cp -r /usr/share/nginx/html/* /usr/share/nginx/html/one_thing_out/ || true
# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf
COPY vite-nginx.conf /etc/nginx/conf.d/nginx.conf

# Add entrypoint script
COPY entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

# Expose the port that Nginx will listen on
EXPOSE 80

# Command to start Nginx using the entrypoint shell script
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
