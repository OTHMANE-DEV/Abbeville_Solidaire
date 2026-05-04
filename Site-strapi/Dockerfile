FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Create directories for uploads, database, and logs
RUN mkdir -p .tmp public/uploads logs

# Ensure directories exist and copy existing data
RUN mkdir -p .tmp public/uploads

# Copy existing database and uploads
COPY .tmp/ ./.tmp/
COPY public/uploads/ ./public/uploads/

# Copy initialization script
COPY init-documentation.sh ./init-documentation.sh

# Set proper permissions
RUN chmod -R 755 .tmp public/uploads logs
RUN chmod +x init-documentation.sh

# Build the admin panel
RUN npm run build

# Expose port
EXPOSE 1337

# Start the application
CMD ["npm", "start"]
