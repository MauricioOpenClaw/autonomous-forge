import { LangChainAgent, LLMChain } from 'langchain';
import { GroqModel } from 'langchain/llms';

interface GroqModelOptions {
  maxTokens: number;
  temperature: number;
}

class Groq implements LLMChain {
  private model: GroqModel;
  private options: GroqModelOptions;

  constructor(maxTokens: number = 2048, temperature: number = 0.7) {
    this.model = new GroqModel();
    this.options = { maxTokens, temperature };
  }

  async call(prompt: string): Promise<string> {
    const response = await this.model.generate(prompt, this.options);
    return response;
  }
}

export class GroqAgent extends LangChainAgent {
  private groq: Groq;

  constructor() {
    super();
    this.groq = new Groq();
  }

  async act(prompt: string): Promise<string> {
    const response = await this.groq.call(prompt);
    return response;
  }
}