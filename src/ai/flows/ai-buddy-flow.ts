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
import wav from 'wav';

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
  audio: z.string().optional(),
});
export type AIBuddyOutput = z.infer<typeof AIBuddyOutputSchema>;

export async function askAIBuddy(history: Message[]): Promise<AIBuddyOutput> {
  const output = await aiBuddyFlow({ history });
  return output;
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
    const response = await econBuddyPrompt({
      history: history,
    });
    const textResponse = response.text ?? 'Sorry, I could not generate a response.';

    if (!textResponse) {
      return { text: 'Sorry, I could not generate a response.' };
    }

    try {
      const { media } = await ai.generate({
        model: 'googleai/gemini-2.5-flash-preview-tts',
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
          },
        },
        prompt: textResponse,
      });

      if (!media) {
        return { text: textResponse };
      }

      const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
      );
      const wavBase64 = await toWav(audioBuffer);

      return {
        text: textResponse,
        audio: 'data:audio/wav;base64,' + wavBase64,
      };
    } catch (e) {
      console.error('TTS generation failed', e);
      // Return text only if TTS fails
      return { text: textResponse };
    }
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
