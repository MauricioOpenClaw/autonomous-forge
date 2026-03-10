FROM node:16-alpine

# Set working directory to /app
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source files
COPY . .

# Expose port
EXPOSE 3000

# Set environment variables
ENV GITHUB_TOKEN=${GITHUB_TOKEN}
ENV OPENCLAW_API_KEY=${OPENCLAW_API_KEY}
ENV GEMINI_API_KEY=${GEMINI_API_KEY}
ENV GROQ_API_KEY=${GROQ_API_KEY}

# Run command to start the application
CMD ["npm", "start"]

# Set up volumes
VOLUME /app/code

# Define environment variables
ENV SECRET_MASKING=true
ENV COMMAND_FILTERING=true
ENV HUMAN_IN_THE_LOOP=true

# Add OpenClaw and Docker runtime dependencies
RUN pip install langchain
RUN pip install docker

# Define environment variables for the pipeline
ENV GITHUB_BRANCH=${GITHUB_BRANCH}
ENV GITHUB_REPOSITORY=${GITHUB_REPOSITORY}
ENV PIPELINE_DIR=${PIPELINE_DIR}