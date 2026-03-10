import * as Docker from 'dockerode';
import { exec } from 'child_process';
import { DockerContainer } from 'dockerode';
import * as fs from 'fs';
import * as path from 'path';

const docker = new Docker();

interface CreateContainerOptions {
  image: string;
  volume: string;
  environment: { [key: string]: string };
}

class DockerUtils {
  async createContainer(options: CreateContainerOptions): Promise<DockerContainer> {
    try {
      const container = await docker.createContainer({
        Image: options.image,
        Volumes: {
          [options.volume]: {
            bind: '/app',
            mode: 'rw',
          },
        },
        Env: Object.keys(options.environment).map((key) => `${key}=${options.environment[key]}`),
        AttachStdout: true,
        AttachStderr: true,
        Tty: true,
      });

      return container;
    } catch (error) {
      throw new Error(`Failed to create Docker container: ${error.message}`);
    }
  }

  async startContainer(container: DockerContainer): Promise<void> {
    try {
      await container.start();
    } catch (error) {
      throw new Error(`Failed to start Docker container: ${error.message}`);
    }
  }

  async stopContainer(container: DockerContainer): Promise<void> {
    try {
      await container.stop();
    } catch (error) {
      throw new Error(`Failed to stop Docker container: ${error.message}`);
    }
  }

  async removeContainer(container: DockerContainer): Promise<void> {
    try {
      await container.remove();
    } catch (error) {
      throw new Error(`Failed to remove Docker container: ${error.message}`);
    }
  }

  async execCommand(container: DockerContainer, command: string): Promise<string> {
    try {
      const result = await container.exec({
        Cmd: ['/bin/sh', '-c', command],
        AttachStdout: true,
        AttachStderr: true,
      });

      return new Promise((resolve, reject) => {
        const stdout = [];
        const stderr = [];

        result.stdout.on('data', (data) => {
          stdout.push(data.toString());
        });

        result.stderr.on('data', (data) => {
          stderr.push(data.toString());
        });

        result.on('end', () => {
          if (result.exitCode === 0) {
            resolve(stdout.join(''));
          } else {
            reject(new Error(`Command failed with exit code ${result.exitCode}: ${stderr.join('')}`));
          }
        });
      });
    } catch (error) {
      throw new Error(`Failed to execute command in Docker container: ${error.message}`);
    }
  }

  async pullImage(image: string): Promise<void> {
    try {
      await docker.pull(image);
    } catch (error) {
      throw new Error(`Failed to pull Docker image: ${error.message}`);
    }
  }
}

export const dockerUtils = new DockerUtils();

export function getProjectVolume(projectName: string): string {
  return `/app/${projectName}`;
}

export function getImageName(projectName: string): string {
  return `mauricioopenclaw/${projectName}:latest`;
}

export async function buildDockerImage(projectName: string): Promise<void> {
  const projectVolume = getProjectVolume(projectName);
  const imageName = getImageName(projectName);

  try {
    await exec(`docker build -t ${imageName} .`);
  } catch (error) {
    throw new Error(`Failed to build Docker image: ${error.message}`);
  }
}