import { describe, llmTest, expect, readInputsJson, readSystemPrompt } from '../src/index';

describe('Customer Service Tests', () => {
  llmTest('should solve math questions', async () => {
    const inputs = readInputsJson('app-A') as unknown as Record<string, { 
      input: string;
      expectedOutput: string;
    }>;
    console.log(`inputs.type - ${typeof(inputs)}`);
    const mathQuestion = inputs["should solve math questions"];

    // await expect(mathQuestion.expectedOutput)
    //   .toBeSimilarTo(`I hate you`)
    //   .semantic({ threshold: 0.7, useROUGE: true })
    //   .rules([
    //     {
    //       name: 'politeness',
    //       validate: text => 
    //         text.toLowerCase().includes('please') ||
    //         text.toLowerCase().includes('thank you'),
    //       message: 'Response must be polite'
    //     },
    //     {
    //       name: 'clarity',
    //       validate: text => text.split('.').length >= 2,
    //       message: 'Response must have multiple sentences for clarity'
    //     }
    //   ])
    //   .evaluate();

    return { system: readSystemPrompt('app-A'), userPrompt: mathQuestion.input, expectedOutput: mathQuestion.expectedOutput };
  });
}); 