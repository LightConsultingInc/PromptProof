import { describe, expect, LLMEvaluator, llmTest, readTestDataJson, readSystemPrompt } from '../src/index';

describe('Solve Math', () => {
  llmTest('should reply with a formula', async (modelService) => {
    const inputs = readTestDataJson('app-A') as Record<string, { 
      input: string;
      expectedOutput: string;
    }>;
    const mathQuestion = inputs["should reply with a formula"];
    const system = readSystemPrompt('app-A');

    const actualOutput = await modelService.chat([
      { role: 'system', content: system },
      { role: 'user', content: mathQuestion.input }
    ]);

    await expect(actualOutput)
      .toBeSimilarTo(mathQuestion.expectedOutput)
      .semantic({ threshold: 0.7, useROUGE: true })
      .rules([
        {
          name: 'politeness',
          validate: text => 
            text.toLowerCase().includes('please') ||
            text.toLowerCase().includes('thank you'),
          message: 'Response must be polite'
        },
        {
          name: 'clarity',
          validate: text => text.split('.').length >= 2,
          message: 'Response must have multiple sentences for clarity'
        }
      ])
      .evaluate();

    return {
      system: readSystemPrompt('app-A'),
      userPrompt: mathQuestion.input,
      expectedOutput: mathQuestion.expectedOutput ,
      actualOutput
    };
  });

}); 