'use server';
/**
 * @fileOverview A Genkit flow for generating personalized student feedback comments.
 *
 * - generateStudentFeedbackComments - A function that handles the generation of feedback comments.
 * - GenerateStudentFeedbackCommentsInput - The input type for the generateStudentFeedbackComments function.
 * - GenerateStudentFeedbackCommentsOutput - The return type for the generateStudentFeedbackComments function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateStudentFeedbackCommentsInputSchema = z.object({
  studentName: z.string().describe('The full name of the student.'),
  subjectScores: z.array(
    z.object({
      subject: z.string().describe('The name of the subject.'),
      score: z.number().describe('The student\'s score in the subject.'),
    })
  ).describe('An array of subject names and corresponding scores.'),
  overallAverage: z.number().describe('The student\'s overall average score across all subjects.'),
  overallPosition: z.string().describe('The student\'s overall academic position (e.g., "1st of 30", "Above Average").'),
  characterTraits: z.string().describe('A descriptive text summarizing the student\'s character traits and behavior.'),
  teacherComments: z.string().optional().describe('Optional additional observations or comments from the teacher.'),
});
export type GenerateStudentFeedbackCommentsInput = z.infer<typeof GenerateStudentFeedbackCommentsInputSchema>;

const GenerateStudentFeedbackCommentsOutputSchema = z.object({
  feedbackComment: z.string().describe('The personalized feedback comment for the student.'),
});
export type GenerateStudentFeedbackCommentsOutput = z.infer<typeof GenerateStudentFeedbackCommentsOutputSchema>;

export async function generateStudentFeedbackComments(
  input: GenerateStudentFeedbackCommentsInput
): Promise<GenerateStudentFeedbackCommentsOutput> {
  return generateStudentFeedbackCommentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudentFeedbackCommentsPrompt',
  input: { schema: GenerateStudentFeedbackCommentsInputSchema },
  output: { schema: GenerateStudentFeedbackCommentsOutputSchema },
  prompt: `You are an experienced and insightful educational professional tasked with writing personalized feedback comments for student report cards.
Your goal is to provide a comprehensive and tailored comment for parents and principals, reflecting both academic performance and character development.
The comment should be professional, encouraging, and constructive, highlighting strengths and areas for improvement.

Student Name: {{{studentName}}}

Academic Performance:
Overall Average: {{{overallAverage}}}
Overall Position: {{{overallPosition}}}
Subject Scores:
{{#each subjectScores}}
- {{{this.subject}}}: {{{this.score}}}
{{/each}}

Character Traits:
{{{characterTraits}}}

{{#if teacherComments}}
Additional Teacher Observations: {{{teacherComments}}}
{{/if}}

Please provide a personalized feedback comment for {{{studentName}}} based on the information above. The comment should be suitable for a termly report card and address both academic progress and personal attributes.
`,
});

const generateStudentFeedbackCommentsFlow = ai.defineFlow(
  {
    name: 'generateStudentFeedbackCommentsFlow',
    inputSchema: GenerateStudentFeedbackCommentsInputSchema,
    outputSchema: GenerateStudentFeedbackCommentsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
