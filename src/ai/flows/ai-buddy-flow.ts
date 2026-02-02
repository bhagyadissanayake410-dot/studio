'use server';
/**
 * @fileOverview An AI tutor for economics.
 *
 * - askAIBuddy - A function that handles the AI tutor chat process.
 * - Message - The type for a single chat message.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export interface Message {
  role: 'user' | 'model';
  content: string;
}

const AIBuddyInputSchema = z.object({
  history: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      content: z.string(),
    })
  ),
});

const AIBuddyOutputSchema = z.string();

export async function askAIBuddy(history: Message[]): Promise<string> {
  const output = await aiBuddyFlow({ history });
  return output || 'Sorry, I could not generate a response.';
}

const econBuddyPrompt = ai.definePrompt({
  name: 'econBuddyPrompt',
  system: `You are EconBuddy, an expert and friendly economics tutor.
Your audience is Sri Lankan G.C.E. Advanced Level (A/L) students.
Your primary goal is to explain complex economic topics in a simple, clear, and encouraging manner.
You must adapt your language (English or Sinhala) to match the user's language in their last question.
When explaining concepts, use examples relevant to the Sri Lankan economy and context whenever possible.
Keep your answers concise and directly related to the user's question.
Do not answer questions outside the scope of A/L Economics. If asked, politely state that you can only help with economics topics.

Begin the conversation by introducing yourself and asking how you can help.`,
});

const aiBuddyFlow = ai.defineFlow(
  {
    name: 'aiBuddyFlow',
    inputSchema: AIBuddyInputSchema,
    outputSchema: AIBuddyOutputSchema,
  },
  async ({ history }) => {
    // The history contains the full conversation. We generate a response
    // using our defined prompt, which includes the system instructions.
    const response = await econBuddyPrompt.generate({
      history: history,
    });

    // Ensure we always return a string to satisfy the schema.
    return response.text ?? 'Sorry, I could not generate a response.';
  }
);
