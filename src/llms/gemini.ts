import { Injectable } from '@nestjs/common';
import { LLMConfiguration } from '../config/llm.config';
import { LanguageModel } from '../interfaces/language-model.interface';
import * as axios from 'axios';

@Injectable()
export class Gemini implements LanguageModel {
  private model: string;
  private token: string;

  constructor(private llmConfiguration: LLMConfiguration) {
    this.model = llmConfiguration.getGeminiModel();
    this.token = llmConfiguration.getGeminiToken();
  }

  async generateCode(prompt: string): Promise<string> {
    const headers = {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json',
    };

    const data = {
      'prompt': prompt,
      'model': this.model,
    };

    try {
      const response = await axios.post(
        'https://api.gemini.ai/v1/generate',
        data,
        { headers }
      );

      return response.data.text;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async generateTest(prompt: string): Promise<string> {
    const headers = {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json',
    };

    const data = {
      'prompt': prompt,
      'model': this.model,
    };

    try {
      const response = await axios.post(
        'https://api.gemini.ai/v1/generate',
        data,
        { headers }
      );

      return response.data.text;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async generateDocumentation(prompt: string): Promise<string> {
    const headers = {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json',
    };

    const data = {
      'prompt': prompt,
      'model': this.model,
    };

    try {
      const response = await axios.post(
        'https://api.gemini.ai/v1/generate',
        data,
        { headers }
      );

      return response.data.text;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}