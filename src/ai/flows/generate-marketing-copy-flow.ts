'use server';
/**
 * @fileOverview An AI agent for generating diverse and compelling marketing copy for virtual chat products.
 *
 * - generateMarketingCopy - A function that handles the marketing copy generation process.
 * - GenerateMarketingCopyInput - The input type for the generateMarketingCopy function.
 * - GenerateMarketingCopyOutput - The return type for the generateMarketingCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingCopyInputSchema = z.object({
  productName: z.string().describe('The name of the virtual chat product.'),
  productFeatures: z
    .string()
    .describe('A detailed description of the virtual chat product\'s features and functionalities.'),
  targetAudience: z
    .string()
    .describe('A description of the target audience for the virtual chat product.'),
});
export type GenerateMarketingCopyInput = z.infer<
  typeof GenerateMarketingCopyInputSchema
>;

const GenerateMarketingCopyOutputSchema = z.object({
  productDescription: z
    .string()
    .describe('A compelling and detailed product description.'),
  adSnippet: z.string().describe('A short, engaging ad snippet for advertising platforms.'),
  socialMediaPost: z
    .string()
    .describe('A creative social media post suitable for platforms like Twitter or LinkedIn.'),
});
export type GenerateMarketingCopyOutput = z.infer<
  typeof GenerateMarketingCopyOutputSchema
>;

export async function generateMarketingCopy(
  input: GenerateMarketingCopyInput
): Promise<GenerateMarketingCopyOutput> {
  return generateMarketingCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingCopyPrompt',
  input: {schema: GenerateMarketingCopyInputSchema},
  output: {schema: GenerateMarketingCopyOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in promoting innovative virtual chat products.
Your goal is to generate diverse and compelling marketing copy based on the provided product details and target audience.

Product Name: {{{productName}}}
Product Features: {{{productFeatures}}}
Target Audience: {{{targetAudience}}}

Based on the information above, generate the following:
1. A compelling product description that highlights key benefits and features.
2. A short, engaging ad snippet for use in advertising campaigns.
3. A creative social media post to attract the target audience.
`,
});

const generateMarketingCopyFlow = ai.defineFlow(
  {
    name: 'generateMarketingCopyFlow',
    inputSchema: GenerateMarketingCopyInputSchema,
    outputSchema: GenerateMarketingCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
