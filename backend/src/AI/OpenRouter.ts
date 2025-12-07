import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export interface QuestionValidationResponse {
  validQuestion: boolean;
  response: string | null;
}

export interface StructuredOutputConfig {
  json_schema: {
    name: string;
    strict: boolean;
    schema: object;
  };
  system_message: string;
  model: string;
  user_message: string;
}

export class OpenRouter {
  private apiKey: string;
  private baseUrl: string = 'https://openrouter.ai/api/v1/chat/completions';

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.OPEN_ROUTER_KEY || '';
    
    if (!this.apiKey) {
      throw new Error('OpenRouter API key is required. Please set OPEN_ROUTER_KEY in your .env file.');
    }
  }

  async prompt(userPrompt: string, model: string = 'openai/gpt-3.5-turbo'): Promise<string> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000', // Optional: for rankings
          'X-Title': 'EPIST-TestProject', // Optional: for rankings
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'user',
              content: userPrompt
            }
          ]
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`OpenRouter API error: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const data:any= await response.json();
      
      // Extract the response text from the API response
      if (data.choices && data.choices.length > 0) {
        return data.choices[0].message.content;
      } else {
        throw new Error('No response from OpenRouter API');
      }
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get response from OpenRouter: ${error.message}`);
      }
      throw error;
    }
  }

  async getStructuredOutput<T = any>(config: StructuredOutputConfig): Promise<T> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'EPIST-TestProject',
        },
        body: JSON.stringify({
          model: config.model,
          messages: [
            {
              role: 'system',
              content: config.system_message
            },
            {
              role: 'user',
              content: config.user_message
            }
          ],
          response_format: {
            type: 'json_schema',
            json_schema: config.json_schema
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`OpenRouter API error: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const data: any = await response.json();
      
      if (data.choices && data.choices.length > 0) {
        const content = data.choices[0].message.content;
        const parsedResponse: T = JSON.parse(content);
        return parsedResponse;
      } else {
        throw new Error('No response from OpenRouter API');
      }
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get structured output: ${error.message}`);
      }
      throw error;
    }
  }

  async validateAndAnswerQuestion(userQuestion: string): Promise<QuestionValidationResponse> {
    return this.getStructuredOutput<QuestionValidationResponse>({
      json_schema: {
        name: 'question_validation',
        strict: true,
        schema: {
          type: 'object',
          properties: {
            validQuestion: {
              type: 'boolean',
              description: 'Whether the input is a valid question that can be answered'
            },
            response: {
              type: ['string', 'null'],
              description: 'The answer to the question if valid, or null if invalid'
            }
          },
          required: ['validQuestion', 'response'],
          additionalProperties: false
        }
      },
      system_message: 'You are a helpful assistant that validates and answers questions. Determine if the input is a valid question that can be answered. If it is a valid question, provide a helpful answer. If it is not a valid question (e.g., gibberish, offensive content, or not actually a question), mark it as invalid.',
      model: 'openai/gpt-4o-mini',
      user_message: userQuestion
    });
  }
}

