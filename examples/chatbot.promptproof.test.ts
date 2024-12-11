import { describe, llmTest, expect } from '../src/index';

describe('Customer Service Tests', () => {
  llmTest('should handle refund request politely', async () => {

    const inputPrompt = `My headphones are crap. They don't sound good and the mic sounds are garbled. 
      I would like to return them and get a refund.`;

    const expectedResponse = `To return your headphones and get a refund, follow these steps:

      1. **Check the Return Policy**: 
        - Review the store or website's return policy. Look for the return window (e.g., 30 days) and any conditions (e.g., original packaging, proof of purchase).

      2. **Locate Proof of Purchase**:  
        - Find your receipt, order confirmation email, or transaction details.

      3. **Prepare the Item for Return**:  
        - Repack the headphones in their original packaging, including all accessories and manuals.

      4. **Contact the Seller**:  
        - Visit the store or contact customer service online/phone. Explain the issues (poor sound quality and garbled mic).

      5. **Request a Refund or Exchange**:  
        - Specify that you'd prefer a refund due to the product's poor performance.

      6. **Ship or Drop Off the Item**:  
        - If returning online, the seller may provide a return shipping label. Ensure you get proof of shipping.  

      If you need help drafting a message or navigating the return process, let me know!`;

    await expect(expectedResponse)
      .toBeSimilarTo(`I understand you'd like a refund for your headphones...`)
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

    return [inputPrompt, expectedResponse];  // Important: Return the request and the expected response string
  });
}); 