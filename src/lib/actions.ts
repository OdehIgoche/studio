"use server";

import { generateStudentFeedbackComments } from "@/ai/flows/generate-student-feedback-comments";
import type { Student, Score } from "@/lib/types";

export type FormState = {
  message: string;
  feedback: string | null;
};

function calculateAverage(scores: Score[]) {
  if (scores.length === 0) return 0;
  const total = scores.reduce((acc, score) => {
    const subjectTotal = (score.ca1 ?? 0) + (score.ca2 ?? 0) + (score.ca3 ?? 0) + (score.exam ?? 0);
    const subjectAverage = subjectTotal / 4;
    return acc + subjectAverage;
  }, 0);
  return total / scores.length;
}

export async function generateFeedbackAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const studentId = formData.get("studentId") as string;
  const studentData = formData.get("studentData") as string;
  const scoresData = formData.get("scoresData") as string;
  const characterTraits = formData.get("characterTraits") as string;

  if (!studentId || !studentData || !scoresData || !characterTraits) {
    return { message: "Error: Missing required data.", feedback: null };
  }

  try {
    const student: Student = JSON.parse(studentData);
    const scores: Score[] = JSON.parse(scoresData);

    const subjectScores = scores.map(score => ({
      subject: score.subjectName,
      score: Math.round(((score.ca1 ?? 0) + (score.ca2 ?? 0) + (score.ca3 ?? 0) + (score.exam ?? 0)) / 4),
    }));

    const overallAverage = calculateAverage(scores);
    
    // This is a placeholder for a real calculation
    const overallPosition = overallAverage > 80 ? "Top 10%" : "Above Average";

    const result = await generateStudentFeedbackComments({
      studentName: student.name,
      subjectScores,
      overallAverage: Math.round(overallAverage),
      overallPosition,
      characterTraits,
      teacherComments: "N/A"
    });

    return {
      message: "Feedback generated successfully.",
      feedback: result.feedbackComment,
    };
  } catch (error) {
    console.error("AI Generation Error:", error);
    return { message: "Error: Failed to generate feedback.", feedback: null };
  }
}
