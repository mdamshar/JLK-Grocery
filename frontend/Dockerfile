FROM node:20-alpine

# Set work directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy project
COPY . .

# Build production bundle
RUN npm run build

# Serve with a simple HTTP server
EXPOSE 3000

CMD ["npm", "run", "preview"]
