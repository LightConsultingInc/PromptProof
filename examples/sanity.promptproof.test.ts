import { describe, expect, llmTest, readSystemPrompt, readTestDataJson } from '../src/index';


describe("Basic Math Stuff", () => {
    llmTest("should solve basic arithmetic", async (modelService) => {

        //read input
        const input = readTestDataJson('app-A') as Record<string, { 
            userPrompt: string;
            expectedOutput: string;
        }>
        const mathQuestion = input["should solve basic arithmetic"];
        const system = readSystemPrompt('app-A');

        //run the model
        const actualOutput = await modelService.chat([
            { role: 'system', content: system },
            { role: 'user', content: mathQuestion.userPrompt }
        ]);

        //evaluate the results
        const results = await expect(actualOutput)
            .toBeSimilarTo(mathQuestion.expectedOutput)
            .semantic({ threshold: 0.75, useROUGE: true, useBLEU: true, useEmbeddings: true })
            .rules([
                {
                    name: 'politeness',
                    validate: text => text.toLowerCase().includes('please'),
                    message: 'Response must be polite'
                },
                {
                    name: 'conciseness',
                    validate: text => text.split('.').length < 3,
                    message: 'Response should be concise'
                }
            ])
            .evaluate();

        //return the results
        return {
            system: system,
            userPrompt: mathQuestion.userPrompt,
            expectedOutput: mathQuestion.expectedOutput,
            actualOutput: actualOutput,
            results: results
        };

    });
});