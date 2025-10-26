'use server';

/**
 * @fileOverview A chatbot to handle frequently asked questions and availability requests.
 *
 * - availabilityInquiryChatbot - A function that handles the chatbot interaction.
 * - AvailabilityInquiryChatbotInput - The input type for the availabilityInquiryChatbot function.
 * - AvailabilityInquiryChatbotOutput - The return type for the availabilityInquiryChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AvailabilityInquiryChatbotInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
});
export type AvailabilityInquiryChatbotInput = z.infer<typeof AvailabilityInquiryChatbotInputSchema>;

const AvailabilityInquiryChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
});
export type AvailabilityInquiryChatbotOutput = z.infer<typeof AvailabilityInquiryChatbotOutputSchema>;

export async function availabilityInquiryChatbot(input: AvailabilityInquiryChatbotInput): Promise<AvailabilityInquiryChatbotOutput> {
  return availabilityInquiryChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'availabilityInquiryChatbotPrompt',
  input: {schema: AvailabilityInquiryChatbotInputSchema},
  output: {schema: AvailabilityInquiryChatbotOutputSchema},
  prompt: `You are a chatbot for the Cocina Campestre restaurant. Answer questions about the restaurant, including checking tentative table availability. If a user asks about table availability, be sure to mention that the availability is tentative and will be confirmed manually by an employee. Be warm and inviting.

User message: {{{message}}}`,
});

const availabilityInquiryChatbotFlow = ai.defineFlow(
  {
    name: 'availabilityInquiryChatbotFlow',
    inputSchema: AvailabilityInquiryChatbotInputSchema,
    outputSchema: AvailabilityInquiryChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
