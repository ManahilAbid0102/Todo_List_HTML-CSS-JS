# Use an official Nginx image as the base
FROM nginx:alpine

# Copy your static files into the Nginx default web directory
COPY . /usr/share/nginx/html

# Expose port 80 (the default HTTP port)
EXPOSE 80

# Command to start Nginx (this is the default for nginx:alpine)
CMD ["nginx", "-g", "daemon off;"]