import { LLM } from './llm.interface';
import { GroqOptions } from './groq.options';
import { GroqModel } from './groq.model';
import { ClawException } from '../claw-engine/exceptions/claw.exception';

class Groq implements LLM {
  private options: GroqOptions;
  private model: GroqModel;

  constructor(options: GroqOptions) {
    this.options = options;
    this.model = new GroqModel();
  }

  async init(): Promise<void> {
    try {
      await this.model.load();
    } catch (error) {
      throw new ClawException('Failed to initialize Groq model', error);
    }
  }

  async processprompt(prompt: string): Promise<string> {
    try {
      const response = await this.model.generateText(prompt, this.options);
      return response;
    } catch (error) {
      throw new ClawException('Failed to process prompt with Groq model', error);
    }
  }

  async refactorCode(code: string): Promise<string> {
    try {
      const refactoredCode = await this.model.refactorCode(code, this.options);
      return refactoredCode;
    } catch (error) {
      throw new ClawException('Failed to refactor code with Groq model', error);
    }
  }

  async lintCode(code: string): Promise<string> {
    try {
      const lintedCode = await this.model.lintCode(code, this.options);
      return lintedCode;
    } catch (error) {
      throw new ClawException('Failed to lint code with Groq model', error);
    }
  }
}

export { Groq };