import { describe, expect, llmTest, readTestDataJson, readSystemPrompt } from '../src/index';

describe('Solve Math', () => {
  llmTest('should reply with a formula', async (modelService) => {

    //read input
    const input = readTestDataJson('app-A') as Record<string, { 
      userPrompt: string;
      expectedOutput: string;
    }>
    const formulaQuestion = input["should reply with a formula"];
    const system = readSystemPrompt('app-A');

    //run the model
    const actualOutput = await modelService.chat([
      { role: 'system', content: system },
      { role: 'user', content: formulaQuestion.userPrompt }
    ]);

    //evaluate the results
    const results = await expect(actualOutput)
      .toBeSimilarTo(formulaQuestion.expectedOutput)
      .semantic({ threshold: 0.75, useROUGE: true, useBLEU: true, useEmbeddings: true })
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

    //return the results  
    return {
      system: system,
      userPrompt: formulaQuestion.userPrompt,
      expectedOutput: formulaQuestion.expectedOutput,
      actualOutput: actualOutput,
      results: results
    };

  });
}); 