import { IPlan } from '../agent';
import { IProject } from '../models/project';
import { IGeminiResponse, ILlama3Response } from './gemini-service.generated';
import { container } from './container';
import { githubService } from './github-service';
import { logger } from './logger';

interface IForgeOptions {
  briefing: string;
  profile: string;
}

class Pipeline {
  static async run(project: IProject, options: IForgeOptions) {
    await this.validateProject(project);
    await this.generateCode(project, options);
    await this.autotest(project);
    await this.generateScaffolding(project);
    await this.pushToGitHub(project, options);
    await this.generateReport(project);
  }

  private static validateProject(project: IProject) {
    const validatingAgent = container.resolve('ValidatingAgent');
    return validatingAgent.execute(project.briefing);
  }

  private static async generateCode(project: IProject, options: IForgeOptions) {
    const generatingAgent = container.resolve('CoreCodingAgent');
    const engineOutput = await generatingAgent.generate(project, options.profile);
    project.code = engineOutput;
  }

  private static async autotest(project: IProject) {
    const automatingAgent = container.resolve('AutomatingAgent');
    const testResults = await automatingAgent.execute(project);
    if (testResults.success) {
      logger.info(`Autotest successful: ${testResults.message}`);
    } else {
      logger.error(`Autotest failed: ${testResults.message}`);
    }
  }

  private static async generateScaffolding(project: IProject) {
    const generatingAgent = container.resolve('ScaffoldingAgent');
    await generatingAgent.execute(project);
  }

  private static async pushToGitHub(project: IProject, options: IForgeOptions) {
    const pushingAgent = container.resolve('PushingAgent');
    await pushingAgent.push(project, options.profile);
  }

  private static async generateReport(project: IProject) {
    const generatingAgent = container.resolve('GeneratingReportAgent');
    const report = await generatingAgent.execute(project);
    logger.info(report);
  }
}

export { Pipeline };
```

```typescript
// container.ts
import { IContainer } from './container-interface';
import { container } from './symbol-container';

const container: IContainer = {
  register: (key: symbol, provider: () => any) => {
    container[key] = provider();
  },
  resolve: (key: symbol) => container[key],
};

export { container };
```

```typescript
// github-service.ts
import { IGithubApi } from './github-api.generated';

class GithubService {
  private readonly githubApi: IGithubApi;

  constructor(githubApi: IGithubApi) {
    this.githubApi = githubApi;
  }

  public async createRepository(project: any) {
    const repository = await this.githubApi.createRepository({
      name: project.name,
      description: project.description,
    });
    return repository;
  }

  public async pushToRepository(project: any, profile: string) {
    const repository = await this.createRepository(project);
    const commit = await this.githubApi.push({
      repositoryId: repository.id,
      files: project.code,
    });
    return commit;
  }
}

export { githubService };
```

```typescript
// agent/index.ts
import { IPlan } from './plan';
import { container } from '../pipeline/container';

interface IAgent {
  execute: (plan: IPlan) => void;
}

class ValidatingAgent implements IAgent {
  public async execute(plan: IPlan) {
    // implement logic here
  }
}

container.register(Symbol('ValidatingAgent'), () => new ValidatingAgent());

class CoreCodingAgent implements IAgent {
  public async generate(project: any, profile: string) {
    // implement logic here
  }
}

container.register(Symbol('CoreCodingAgent'), () => new CoreCodingAgent());
```

```typescript
// agent/plan.ts
interface IPlan {
  briefing: string;
}