FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install --legacy-peer-deps || npm install

# Copy application code
COPY . .

# Expose port
EXPOSE 3000

# Start the application in development mode
# For production, use: CMD ["npm", "run", "start"]
CMD ["npm", "run", "dev"]

