import { execSync } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { Docker } from 'dockerode';
import * as octokit from '@octokit/octokit';

const docker = new Docker();
const octokitClient = new octokit.Octokit({
  auth: 'your-github-token',
  baseUrl: 'https://api.github.com',
});

const setupDocker = async () => {
  try {
    const dockerComposeFile = join(__dirname, '..', 'docker-compose.yml');
    const dockerComposeContent = readFileSync(dockerComposeFile, 'utf8');
    const dockerComposeConfig = JSON.parse(dockerComposeContent);

    // Create Docker network if it doesn't exist
    const networkName = 'autonomous-forge-network';
    const networks = await docker.listNetworks();
    const existingNetwork = networks.find((network) => network.Name === networkName);
    if (!existingNetwork) {
      await docker.createNetwork({ Name: networkName });
    }

    // Pull required Docker images
    await docker.pull(dockerComposeConfig.services.claw_engine.image);
    await docker.pull(dockerComposeConfig.services.fly_io.image);
    await docker.pull(dockerComposeConfig.services.vercel.image);

    console.log('Docker setup completed');
  } catch (error) {
    console.error('Error setting up Docker:', error);
  }
};

const setupGitHub = async () => {
  try {
    const githubToken = 'your-github-token';
    const gh = octokitClient;

    // Check if token is valid
    await gh.rest.users.getAuthenticated();

    // Create a new GitHub repository if it doesn't exist
    const repoName = 'autonomous-forge';
    const repo = await gh.rest.repos.get({ owner: 'MauricioOpenClaw', repo: repoName });
    if (!repo.data) {
      await gh.rest.repos.create({
        owner: 'MauricioOpenClaw',
        name: repoName,
        description: 'Autonomous Forge repository',
        private: true,
      });
    }

    console.log('GitHub setup completed');
  } catch (error) {
    console.error('Error setting up GitHub:', error);
  }
};

const setupSystemPrompt = async () => {
  try {
    const systemPromptFile = join(__dirname, '..', 'core', 'claw-engine', 'system-prompt.json');
    const systemPromptContent = {
      // Add system prompt configuration here
    };

    writeFileSync(systemPromptFile, JSON.stringify(systemPromptContent, null, 2));

    console.log('System prompt setup completed');
  } catch (error) {
    console.error('Error setting up system prompt:', error);
  }
};

const main = async () => {
  await setupDocker();
  await setupGitHub();
  await setupSystemPrompt();
};

main();