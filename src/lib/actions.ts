'use server';

import {
  generateMarketingCopy,
  type GenerateMarketingCopyInput,
  type GenerateMarketingCopyOutput
} from '@/ai/flows/generate-marketing-copy-flow';

export async function handleGenerateMarketingCopy(
  input: GenerateMarketingCopyInput
): Promise<GenerateMarketingCopyOutput | null> {
  try {
    const output = await generateMarketingCopy(input);
    return output;
  } catch (error) {
    console.error('Error generating marketing copy:', error);
    return null;
  }
}
