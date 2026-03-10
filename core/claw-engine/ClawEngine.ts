import { OpenClaw } from '@openclaw/core';
import { Gemini } from '@gemini/pro';
import { Groq } from '@groq/llm';
import { DockerCompose } from 'docker-compose';
import { GitHub } from 'github-api';
import * as fs from 'fs';
import * as path from 'path';

interface ClawEngineConfig {
  githubToken: string;
  geminiApiKey: string;
  groqApiKey: string;
  dockerComposeFilePath: string;
}

class ClawEngine {
  private openclaw: OpenClaw;
  private gemini: Gemini;
  private groq: Groq;
  private dockerCompose: DockerCompose;
  private github: GitHub;

  constructor(config: ClawEngineConfig) {
    this.openclaw = new OpenClaw();
    this.gemini = new Gemini(config.geminiApiKey);
    this.groq = new Groq(config.groqApiKey);
    this.dockerCompose = new DockerCompose(config.dockerComposeFilePath);
    this.github = new GitHub(config.githubToken);
  }

  async ingestBriefing(briefingFilePath: string): Promise<void> {
    const briefing = await this.readBriefingFile(briefingFilePath);
    await this.openclaw.ingestBriefing(briefing);
  }

  async validateScope(): Promise<void> {
    const projectViability = await this.openclaw.validateProjectViability();
    if (!projectViability) {
      throw new Error('Project is not viable');
    }
    const backlog = await this.openclaw.generateBacklog();
    await this.saveBacklog(backlog);
  }

  async scaffoldProject(): Promise<void> {
    const projectStructure = await this.openclaw.generateProjectStructure();
    await this.createProjectDirectories(projectStructure);
  }

  async generateCode(): Promise<void> {
    const codeFiles = await this.openclaw.generateCodeFiles();
    await this.writeCodeFiles(codeFiles);
  }

  async generateUI(): Promise<void> {
    const uiFiles = await this.openclaw.generateUIFiles();
    await this.writeUIFiles(uiFiles);
  }

  async generateTests(): Promise<void> {
    const testFiles = await this.openclaw.generateTestFiles();
    await this.writeTestFiles(testFiles);
  }

  async runTests(): Promise<void> {
    await this.openclaw.runTests();
  }

  async generateDocumentation(): Promise<void> {
    const documentationFiles = await this.openclaw.generateDocumentationFiles();
    await this.writeDocumentationFiles(documentationFiles);
  }

  async lintCode(): Promise<void> {
    await this.openclaw.lintCode();
  }

  async pushCodeToGitHub(): Promise<void> {
    await this.github.pushCodeToRepository();
  }

  async sendFinalReport(): Promise<void> {
    await this.openclaw.sendFinalReport();
  }

  private async readBriefingFile(briefingFilePath: string): Promise<string> {
    return fs.promises.readFile(briefingFilePath, 'utf8');
  }

  private async saveBacklog(backlog: string): Promise<void> {
    const backlogFilePath = path.join(process.cwd(), 'backlog.md');
    await fs.promises.writeFile(backlogFilePath, backlog);
  }

  private async createProjectDirectories(projectStructure: string): Promise<void> {
    const projectRoot = path.join(process.cwd(), 'projects');
    await fs.promises.mkdir(projectRoot, { recursive: true });
    const projectDirectories = projectStructure.split('\n').filter((line) => line.startsWith('#'));
    for (const directory of projectDirectories) {
      const directoryPath = path.join(projectRoot, directory.substring(1).trim());
      await fs.promises.mkdir(directoryPath, { recursive: true });
    }
  }

  private async writeCodeFiles(codeFiles: string[]): Promise<void> {
    for (const codeFile of codeFiles) {
      const codeFilePath = path.join(process.cwd(), 'projects', codeFile);
      await fs.promises.writeFile(codeFilePath, codeFile);
    }
  }

  private async writeUIFiles(uiFiles: string[]): Promise<void> {
    for (const uiFile of uiFiles) {
      const uiFilePath = path.join(process.cwd(), 'projects', uiFile);
      await fs.promises.writeFile(uiFilePath, uiFile);
    }
  }

  private async writeTestFiles(testFiles: string[]): Promise<void> {
    for (const testFile of testFiles) {
      const testFilePath = path.join(process.cwd(), 'projects', testFile);
      await fs.promises.writeFile(testFilePath, testFile);
    }
  }

  private async writeDocumentationFiles(documentationFiles: string[]): Promise<void> {
    for (const documentationFile of documentationFiles) {
      const documentationFilePath = path.join(process.cwd(), 'projects', documentationFile);
      await fs.promises.writeFile(documentationFilePath, documentationFile);
    }
  }
}

export default ClawEngine;