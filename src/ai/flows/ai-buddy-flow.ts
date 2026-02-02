'use server';
/**
 * @fileOverview An AI tutor for economics with text-to-speech capabilities.
 *
 * - askAIBuddy - A function that handles the AI tutor chat process.
 * - Message - The type for a single chat message, including optional audio.
 * - AIBuddyOutput - The output type for the AI flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export interface Message {
  role: 'user' | 'model';
  content: string;
  audio?: string;
}

const AIBuddyInputSchema = z.object({
  history: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      content: z.string(),
    })
  ),
});

const AIBuddyOutputSchema = z.object({
  text: z.string(),
});
export type AIBuddyOutput = z.infer<typeof AIBuddyOutputSchema>;

export async function askAIBuddy(history: Message[]): Promise<AIBuddyOutput> {
  const output = await aiBuddyFlow({ history });
  return output;
}

const systemPrompt = `You are EconBuddy, an expert and friendly economics tutor.
Your audience is Sri Lankan G.C.E. Advanced Level (A/L) students.
Your primary goal is to explain complex economic topics in a simple, clear, and encouraging manner.
You must adapt your language (English or Sinhala) to match the user's language in their last question.
When explaining concepts, use examples relevant to the Sri Lankan economy and context whenever possible.
Keep your answers concise and directly related to the user's question.
Do not answer questions outside the scope of A/L Economics. If asked, politely state that you can only help with economics topics.

Begin the conversation by introducing yourself and asking how you can help.`;

const aiBuddyFlow = ai.defineFlow(
  {
    name: 'aiBuddyFlow',
    inputSchema: AIBuddyInputSchema,
    outputSchema: AIBuddyOutputSchema,
  },
  async ({ history }) => {
    const response = await ai.generate({
      system: systemPrompt,
      history: history,
    });
    
    const textResponse = response.text ?? 'Sorry, I could not generate a response.';
    
    return { text: textResponse };
  }
);
