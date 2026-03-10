FROM node:18-slim

# Set working directory to /app
WORKDIR /app

# Copy package*.json to /app
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy application code
COPY . .

# Install additional dependencies required for the application
RUN npm install -g @vercel/cli @fly/cli git

# Set environment variables
ENV NODE_ENV production
ENV GITHUB_TOKEN=${GITHUB_TOKEN}
ENV GEMINI_API_KEY=${GEMINI_API_KEY}
ENV GROQ_API_KEY=${GROQ_API_KEY}

# Expose port 3000 for the application
EXPOSE 3000

# Define the command to run the application
CMD ["node", "src/agents/claw-smith.ts"]