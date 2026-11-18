FROM node:20-alpine

# Update Alpine packages
RUN apk upgrade --no-cache

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install production dependencies and remove npm
RUN npm ci --omit=dev \
    && npm cache clean --force \
    && rm -rf /usr/local/lib/node_modules/npm \
              /usr/local/bin/npm \
              /usr/local/bin/npx

# Copy application code
COPY . .

EXPOSE 5000

# Run Node.js directly without npm
CMD ["node", "server.js"]
