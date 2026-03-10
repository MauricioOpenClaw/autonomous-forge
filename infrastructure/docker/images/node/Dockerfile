FROM node:16-alpine

# Set work directory to /app
WORKDIR /app

# Set environment variables
ARG NODE_ENV=production
ENV NODE_ENV=$NODE_ENV

# Install dependencies
COPY package*.json ./
RUN npm install || yarn install

# Copy project files
COPY . .

# Expose the port
EXPOSE 3000

# Run command
CMD ["npm", "run", "start"]