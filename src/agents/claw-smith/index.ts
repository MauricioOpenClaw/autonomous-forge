import { Agent } from 'langchain/agents';
import { LLMChain } from 'langchain/chains';
import { Gemini15Pro } from './llms/gemini-1-5-pro';
import { Groq } from './llms/groq';
import { ClawSmithDNA } from './claw-smith-dna';
import { DockerContainer } from 'src/infrastructure/docker/docker-container';
import { GitHubAPI } from 'src/pipelines/github/github-api';
import { ProjectPipeline } from './project-pipeline';

interface AutonomousForgeAgentProps {
  gemini15Pro: Gemini15Pro;
  groq: Groq;
  dockerContainer: DockerContainer;
  gitHubAPI: GitHubAPI;
}

class AutonomousForgeAgent extends Agent {
  private gemini15Pro: Gemini15Pro;
  private groq: Groq;
  private dockerContainer: DockerContainer;
  private gitHubAPI: GitHubAPI;
  private clawSmithDNA: ClawSmithDNA;

  constructor(props: AutonomousForgeAgentProps) {
    super();
    this.gemini15Pro = props.gemini15Pro;
    this.groq = props.groq;
    this.dockerContainer = props.dockerContainer;
    this.gitHubAPI = props.gitHubAPI;
    this.clawSmithDNA = new ClawSmithDNA();
  }

  async receiveBriefing(briefing: string): Promise<void> {
    const projectPipeline = new ProjectPipeline(
      this.clawSmithDNA,
      this.gemini15Pro,
      this.groq,
      this.dockerContainer,
      this.gitHubAPI,
    );
    await projectPipeline.execute(briefing);
  }
}

class ProjectPipeline {
  private clawSmithDNA: ClawSmithDNA;
  private gemini15Pro: Gemini15Pro;
  private groq: Groq;
  private dockerContainer: DockerContainer;
  private gitHubAPI: GitHubAPI;

  constructor(
    clawSmithDNA: ClawSmithDNA,
    gemini15Pro: Gemini15Pro,
    groq: Groq,
    dockerContainer: DockerContainer,
    gitHubAPI: GitHubAPI,
  ) {
    this.clawSmithDNA = clawSmithDNA;
    this.gemini15Pro = gemini15Pro;
    this.groq = groq;
    this.dockerContainer = dockerContainer;
    this.gitHubAPI = gitHubAPI;
  }

  async execute(briefing: string): Promise<void> {
    const project = await this.clawSmithDNA.analyzeBriefing(briefing);
    if (!project) {
      throw new Error('Invalid briefing');
    }

    const scaffold = await this.gemini15Pro.scaffoldProject(project);
    await this.dockerContainer.execute(scaffold);

    const coreCode = await this.gemini15Pro.writeCoreCode(project);
    await this.dockerContainer.execute(coreCode);

    const uiCode = await this.gemini15Pro.writeUICode(project);
    await this.dockerContainer.execute(uiCode);

    await this.groq.refactorCode(project);
    await this.groq.lintCode(project);

    const tests = await this.gemini15Pro.writeTests(project);
    await this.dockerContainer.execute(tests);

    const docs = await this.gemini15Pro.writeDocs(project);
    await this.dockerContainer.execute(docs);

    const repo = await this.gitHubAPI.createRepo(project);
    await this.gitHubAPI.pushCode(repo, project);

    await this.gitHubAPI.createGitHubActions(repo, project);
  }
}

export { AutonomousForgeAgent };