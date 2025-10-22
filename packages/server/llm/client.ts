import OpenAI from 'openai';

const openAIclient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

type generateTextOptions = {
   model?: string;
   prompt: string;
   temperature?: number;
   instructions?: string;
   maxTokens?: number;
   previousResponseId?: string;
};

type generateTextResults = {
   id: string;
   text: string;
};

export const llmClient = {
   async generateText({
      model,
      prompt,
      temperature,
      instructions,
      maxTokens,
      previousResponseId,
   }: generateTextOptions): Promise<generateTextResults> {
      const response = await openAIclient.responses.create({
         model,
         input: prompt,
         temperature,
         instructions,
         max_output_tokens: maxTokens,
         previous_response_id: previousResponseId,
      });

      return {
         id: response.id,
         text: response.output_text,
      };
   },
};
