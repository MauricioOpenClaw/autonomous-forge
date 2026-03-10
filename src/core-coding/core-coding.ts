import { spawnSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { Gemini } from '../llms/gemini';
import { Groq } from '../llms/groq';
import { ProjectConfig } from '../scaffolding/scaffolding';
import { Logger } from '../utils/logger';

const logger = new Logger('CoreCoding');

export class CoreCoding {
  private gemini: Gemini;
  private groq: Groq;

  constructor() {
    this.gemini = new Gemini();
    this.groq = new Groq();
  }

  async generateCoreCode(projectConfig: ProjectConfig) {
    try {
      const { projectName, projectPath, language } = projectConfig;
      const templatesPath = path.join(__dirname, '../templates', language);

      if (!fs.existsSync(projectPath)) {
        fs.mkdirSync(projectPath, { recursive: true });
      }

      const files = fs.readdirSync(templatesPath);
      files.forEach((file) => {
        const filePath = path.join(templatesPath, file);
        const stats = fs.statSync(filePath);
        if (stats.isDirectory()) {
          this.recursiveGenerateCode(projectPath, filePath, language);
        } else {
          this.generateFile(projectPath, filePath, language);
        }
      });

      logger.info(`Core code generated for ${projectName} project`);

      return true;
    } catch (error) {
      logger.error('Error generating core code:', error);
      return false;
    }
  }

  private recursiveGenerateCode(projectPath: string, templatesPath: string, language: string) {
    const files = fs.readdirSync(templatesPath);
    files.forEach((file) => {
      const filePath = path.join(templatesPath, file);
      const stats = fs.statSync(filePath);
      if (stats.isDirectory()) {
        const directoryPath = path.join(projectPath, file);
        if (!fs.existsSync(directoryPath)) {
          fs.mkdirSync(directoryPath, { recursive: true });
        }
        this.recursiveGenerateCode(directoryPath, filePath, language);
      } else {
        this.generateFile(projectPath, filePath, language);
      }
    });
  }

  private generateFile(projectPath: string, templatesPath: string, language: string) {
    const fileContent = fs.readFileSync(templatesPath, 'utf8');
    const fileName = path.basename(templatesPath);
    const filePath = path.join(projectPath, fileName);

    if (language === 'typescript') {
      const generatedCode = this.gemini.generateCode(fileContent);
      fs.writeFileSync(filePath, generatedCode);
    } else if (language === 'python') {
      const generatedCode = this.groq.generateCode(fileContent);
      fs.writeFileSync(filePath, generatedCode);
    }
  }
}