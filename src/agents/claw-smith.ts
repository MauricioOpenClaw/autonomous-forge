import { Gemini } from '../models/gemini';
import { Groq } from '../models/groq';
import { Docker } from '../utils/docker';
import { GitHub } from '../utils/github';

interface ProjectConfig {
  name: string;
  architecture: string;
}

class ClawSmith {
  private gemini: Gemini;
  private groq: Groq;
  private docker: Docker;
  private github: GitHub;

  constructor() {
    this.gemini = new Gemini();
    this.groq = new Groq();
    this.docker = new Docker();
    this.github = new GitHub();
  }

  async ingestBriefing(architecture: string): Promise<ProjectConfig> {
    const projectConfig: ProjectConfig = {
      name: await this.gemini.generateProjectName(architecture),
      architecture,
    };
    return projectConfig;
  }

  async validateScope(projectConfig: ProjectConfig): Promise<boolean> {
    const viability = await this.gemini.evaluateProjectViability(projectConfig.architecture);
    if (!viability) {
      throw new Error('Project is not viable');
    }
    return true;
  }

  async generateCode(projectConfig: ProjectConfig): Promise<void> {
    const scaffold = await this.gemini.generateScaffold(projectConfig.architecture);
    await this.docker.createContainer(scaffold);
    await this.gemini.writeCoreCode(projectConfig);
    await this.generateUI(projectConfig);
  }

  async generateUI(projectConfig: ProjectConfig): Promise<void> {
    const uiCode = await this.gemini.generateUI(projectConfig.architecture);
    await this.docker.writeUICode(uiCode);
  }

  async autoTest(projectConfig: ProjectConfig): Promise<void> {
    const testCode = await this.gemini.generateTestCode(projectConfig.architecture);
    await this.docker.writeTestCode(testCode);
    await this.docker.runTests();
  }

  async generateDocs(projectConfig: ProjectConfig): Promise<void> {
    const readme = await this.gemini.generateReadme(projectConfig.architecture);
    const apiSpec = await this.gemini.generateApiSpec(projectConfig.architecture);
    await this.docker.writeReadme(readme);
    await this.docker.writeApiSpec(apiSpec);
  }

  async lintCode(projectConfig: ProjectConfig): Promise<void> {
    await this.groq.runLinter();
  }

  async pushToGitHub(projectConfig: ProjectConfig): Promise<void> {
    const repoName = projectConfig.name;
    const repo = await this.github.createRepository(repoName);
    await this.docker.pushCodeToRepo(repo);
  }

  async sendFinalReport(projectConfig: ProjectConfig): Promise<void> {
    const repoName = projectConfig.name;
    const repoUrl = `https://github.com/MauricioOpenClaw/${repoName}`;
    // Send report to Telegram/Discord
    //await this.sendReportTelegram(repoUrl);
  }

  async run(projectConfig: ProjectConfig): Promise<void> {
    try {
      await this.generateCode(projectConfig);
      await this.autoTest(projectConfig);
      await this.generateDocs(projectConfig);
      await this.lintCode(projectConfig);
      await this.pushToGitHub(projectConfig);
      await this.sendFinalReport(projectConfig);
    } catch (error) {
      console.error(error);
    }
  }
}

export { ClawSmith };