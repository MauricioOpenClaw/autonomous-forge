import { ClawEngine } from '../core/claw-engine/ClawEngine';
import { Container } from 'typedi';
import { Logger } from '../core/logger/logger';
import { GeminiModel } from '../core/models/gemini.model';
import { GroqModel } from '../core/models/groq.model';
import { Project } from '../core/entities/project.entity';
import { GitHubService } from '../core/services/github.service';

describe('ClawEngine', () => {
  let clawEngine: ClawEngine;
  let logger: Logger;
  let geminiModel: GeminiModel;
  let groqModel: GroqModel;
  let gitHubService: GitHubService;

  beforeEach(async () => {
    Container.reset();
    clawEngine = Container.get(ClawEngine);
    logger = Container.get(Logger);
    geminiModel = Container.get(GeminiModel);
    groqModel = Container.get(GroqModel);
    gitHubService = Container.get(GitHubService);
  });

  it('should create a new project', async () => {
    const project = new Project();
    project.name = 'Test Project';
    project.description = 'This is a test project';
    await clawEngine.createProject(project);
    expect(project.id).toBeGreaterThan(0);
  });

  it('should generate code for a project', async () => {
    const project = new Project();
    project.name = 'Test Project';
    project.description = 'This is a test project';
    await clawEngine.createProject(project);
    await clawEngine.generateCode(project);
    expect(project.code).not.toBeNull();
  });

  it('should test the generated code', async () => {
    const project = new Project();
    project.name = 'Test Project';
    project.description = 'This is a test project';
    await clawEngine.createProject(project);
    await clawEngine.generateCode(project);
    await clawEngine.testCode(project);
    expect(project.testResults).not.toBeNull();
  });

  it('should deploy the project to GitHub', async () => {
    const project = new Project();
    project.name = 'Test Project';
    project.description = 'This is a test project';
    await clawEngine.createProject(project);
    await clawEngine.generateCode(project);
    await clawEngine.deployToGitHub(project);
    expect(project.gitHubUrl).not.toBeNull();
  });

  it('should handle errors', async () => {
    const project = new Project();
    project.name = 'Test Project';
    project.description = 'This is a test project';
    await clawEngine.createProject(project);
    jest.spyOn(geminiModel, 'generateCode').mockRejectedValue(new Error('Error generating code'));
    await expect(clawEngine.generateCode(project)).rejects.toThrowError('Error generating code');
  });
});