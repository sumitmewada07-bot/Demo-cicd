# Step 1: Use lightweight Nginx alpine image
FROM nginx:alpine

# Step 2: Set working directory inside container
WORKDIR /usr/share/nginx/html

# Step 3: Remove default nginx static assets
RUN rm -rf ./*

# Step 4: Copy HTML, CSS, JS and assets to Nginx html folder
COPY index.html style.css script.js ./

# Step 5: Expose port 80 for web traffic
EXPOSE 80

# Step 6: Start Nginx server
CMD ["nginx", "-g", "daemon off;"]