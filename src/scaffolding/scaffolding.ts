import * as fs from 'fs';
import * as path from 'path';
import { Docker } from 'dockerode';
import { Container } from 'dockerode';
import { Project } from '../../interfaces/project';
import { ProjectTypes } from '../../enums/projectTypes';
import { LLMs } from '../../enums/llms';
import { logger } from '../../utils/logger';
import { FileUtil } from '../../utils/fileUtil';

const docker = new Docker();

class Scaffolding {
  private project: Project;
  private llm: LLMs;
  private dockerContainer: Container;

  constructor(project: Project) {
    this.project = project;
    this.llm = LLMs.GEMINI_1_5_PRO;
  }

  async initializeDockerContainer(): Promise<void> {
    try {
      this.dockerContainer = await docker.createContainer({
        Image: 'node:latest',
        Cmd: ['tail', '-f', '/dev/null'],
        Tty: true,
        AttachStdout: true,
        AttachStderr: true,
        OpenStdin: true,
        StdinOnce: false,
      });

      await this.dockerContainer.start();
    } catch (error) {
      logger.error('Error initializing Docker container:', error);
      throw error;
    }
  }

  async generateProjectScaffolding(): Promise<void> {
    try {
      const projectType = this.project.type;
      const projectPath = path.join(process.cwd(), this.project.name);

      if (!fs.existsSync(projectPath)) {
        fs.mkdirSync(projectPath);
      }

      if (projectType === ProjectTypes.NODEJS) {
        await this.generateNodeJsScaffolding(projectPath);
      } else if (projectType === ProjectTypes.GO) {
        await this.generateGoScaffolding(projectPath);
      } else if (projectType === ProjectTypes.PYTHON) {
        await this.generatePythonScaffolding(projectPath);
      }

      await this.generateCleanArchitectureScaffolding(projectPath);
      await this.generateTailwindCssScaffolding(projectPath);
    } catch (error) {
      logger.error('Error generating project scaffolding:', error);
      throw error;
    }
  }

  private async generateNodeJsScaffolding(projectPath: string): Promise<void> {
    try {
      const packageJsonPath = path.join(projectPath, 'package.json');
      const packageJson = {
        name: this.project.name,
        version: '1.0.0',
        scripts: {
          start: 'node index.ts',
        },
        dependencies: {
          '@types/node': '^14.14.41',
        },
        devDependencies: {
          '@types/node': '^14.14.41',
          'ts-node': '^10.2.1',
          'typescript': '^4.2.3',
        },
      };

      fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

      const tsConfigJsonPath = path.join(projectPath, 'tsconfig.json');
      const tsConfigJson = {
        compilerOptions: {
          target: 'es6',
          module: 'commonjs',
          rootDir: './',
          outDir: './dist',
          strict: true,
          esModuleInterop: true,
        },
      };

      fs.writeFileSync(tsConfigJsonPath, JSON.stringify(tsConfigJson, null, 2));

      const indexTsPath = path.join(projectPath, 'index.ts');
      const indexTs = `
        import * as http from 'http';

        const server = http.createServer((req, res) => {
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end('Hello World\\n');
        });

        server.listen(3000, () => {
          console.log('Server running on port 3000');
        });
      `;

      fs.writeFileSync(indexTsPath, indexTs);
    } catch (error) {
      logger.error('Error generating Node.js scaffolding:', error);
      throw error;
    }
  }

  private async generateGoScaffolding(projectPath: string): Promise<void> {
    try {
      const goModPath = path.join(projectPath, 'go.mod');
      const goMod = `
        module ${this.project.name}

        go 1.16
      `;

      fs.writeFileSync(goModPath, goMod);

      const mainGoPath = path.join(projectPath, 'main.go');
      const mainGo = `
        package main

        import (
          "fmt"
          "net/http"
        )

        func main() {
          http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
            fmt.Fprint(w, "Hello World\\n")
          })

          http.ListenAndServe(":3000", nil)
        }
      `;

      fs.writeFileSync(mainGoPath, mainGo);
    } catch (error) {
      logger.error('Error generating Go scaffolding:', error);
      throw error;
    }
  }

  private async generatePythonScaffolding(projectPath: string): Promise<void> {
    try {
      const requirementsTxtPath = path.join(projectPath, 'requirements.txt');
      const requirementsTxt = `
        flask==2.0.1
      `;

      fs.writeFileSync(requirementsTxtPath, requirementsTxt);

      const appPyPath = path.join(projectPath, 'app.py');
      const appPy = `
        from flask import Flask

        app = Flask(__name__)

        @app.route("/")
        def hello():
          return "Hello World\\n"

        if __name__ == "__main__":
          app.run(port=3000)
      `;

      fs.writeFileSync(appPyPath, appPy);
    } catch (error) {
      logger.error('Error generating Python scaffolding:', error);
      throw error;
    }
  }

  private async generateCleanArchitectureScaffolding(projectPath: string): Promise<void> {
    try {
      const entitiesPath = path.join(projectPath, 'entities');
      const useCasesPath = path.join(projectPath, 'useCases');
      const interfacesPath = path.join(projectPath, 'interfaces');
      const infrastructurePath = path.join(projectPath, 'infrastructure');

      if (!fs.existsSync(entitiesPath)) {
        fs.mkdirSync(entitiesPath);
      }

      if (!fs.existsSync(useCasesPath)) {
        fs.mkdirSync(useCasesPath);
      }

      if (!fs.existsSync(interfacesPath)) {
        fs.mkdirSync(interfacesPath);
      }

      if (!fs.existsSync(infrastructurePath)) {
        fs.mkdirSync(infrastructurePath);
      }
    } catch (error) {
      logger.error('Error generating Clean Architecture scaffolding:', error);
      throw error;
    }
  }

  private async generateTailwindCssScaffolding(projectPath: string): Promise<void> {
    try {
      const tailwindConfigPath = path.join(projectPath, 'tailwind.config.js');
      const tailwindConfig = `
        module.exports = {
          mode: 'jit',
          purge: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './public/index.html'],
          theme: {
            extend: {},
          },
          variants: {},
          plugins: [],
        }
      `;

      fs.writeFileSync(tailwindConfigPath, tailwindConfig);

      const postCssConfigPath = path.join(projectPath, 'postcss.config.js');
      const postCssConfig = `
        module.exports = {
          plugins: {
            tailwindcss: {},
            autoprefixer: {},
          },
        }
      `;

      fs.writeFileSync(postCssConfigPath, postCssConfig);
    } catch (error) {
      logger.error('Error generating Tailwind CSS scaffolding:', error);
      throw error;
    }
  }

  async run(): Promise<void> {
    try {
      await this.initializeDockerContainer();
      await this.generateProjectScaffolding();
    } catch (error) {
      logger.error('Error running scaffolding:', error);
      throw error;
    }
  }
}

export { Scaffolding };