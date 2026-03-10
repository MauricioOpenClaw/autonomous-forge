import { GeminiClient } from '@langchain/gemini';
import { GeminiConfig } from './gemini.config';
import { logger } from '../utils/logger';

class GeminiModel {
  private client: GeminiClient;

  constructor(config: GeminiConfig) {
    this.client = new GeminiClient(config);
  }

  async generateCode(prompt: string): Promise<string> {
    try {
      const response = await this.client.generateCode(prompt);
      return response.code;
    } catch (error) {
      logger.error('Gemini code generation failed:', error);
      throw error;
    }
  }

  async validatePrompt(prompt: string): Promise<boolean> {
    try {
      const response = await this.client.validatePrompt(prompt);
      return response.valid;
    } catch (error) {
      logger.error('Gemini prompt validation failed:', error);
      throw error;
    }
  }
}

export const geminiModel = new GeminiModel({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1',
  modelName: 'gpt-3.5',
});

export default geminiModel;