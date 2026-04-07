FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Copy the static files from the local dist folder
COPY ./dist /usr/share/nginx/html/ocd_tips

# Overwrite default nginx config
COPY vite-nginx.conf /etc/nginx/conf.d/default.conf

# Expose the port that Nginx will listen on
EXPOSE 80

# Command to start Nginx
CMD ["nginx", "-g", "daemon off;"]
