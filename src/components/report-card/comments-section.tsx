"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Sparkles, Loader2 } from "lucide-react";
import { generateFeedbackAction, type FormState } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import type { Student, Score } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Generate Principal's Comment
    </Button>
  );
}

type CommentsSectionProps = {
  student: Student;
  scores: Score[];
  characterTraits: string; // The stringified version from TraitsTable
  isStudentView?: boolean;
};

export function CommentsSection({ student, scores, characterTraits, isStudentView = false }: CommentsSectionProps) {
  const { toast } = useToast();
  const [teacherComment, setTeacherComment] = useState("A well-behaved and diligent student who shows respect for peers and teachers. Participates actively in class discussions.");

  const initialState: FormState = { message: "", feedback: null };
  const [state, formAction] = useFormState(generateFeedbackAction, initialState);

  useEffect(() => {
    if (state.message && state.message !== "Feedback generated successfully.") {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: state.message,
      });
    }
  }, [state, toast]);

  const principalComment = state.feedback ?? (isStudentView ? "Keep up the great work. We are proud of your progress this term." : null);

  if (isStudentView) {
      return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t">
              <div>
                  <h3 className="font-headline text-base font-semibold mb-2">Teacher's Comment</h3>
                  <p className="text-sm p-3 bg-muted rounded-lg min-h-[80px]">
                      {teacherComment}
                  </p>
              </div>
              <div>
                  <h3 className="font-headline text-base font-semibold mb-2">Principal's Comment</h3>
                  <p className="text-sm p-3 bg-muted rounded-lg min-h-[80px]">
                      {principalComment}
                  </p>
              </div>
          </div>
      )
  }

  return (
    <div className="space-y-6 pt-6 border-t">
      <h3 className="font-headline text-lg font-semibold">General Comments & Feedback</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Label htmlFor="teacher-comment">Teacher's Comment</Label>
          <Textarea
            id="teacher-comment"
            value={teacherComment}
            onChange={(e) => setTeacherComment(e.target.value)}
            rows={4}
            placeholder="Enter teacher's comments here."
            className="mt-2"
          />
        </div>

        <form action={formAction} className="space-y-4">
          <input type="hidden" name="studentId" value={student.id} />
          <input type="hidden" name="studentData" value={JSON.stringify(student)} />
          <input type="hidden" name="scoresData" value={JSON.stringify(scores)} />
          <input type="hidden" name="characterTraits" value={characterTraits} />
          <input type="hidden" name="teacherComments" value={teacherComment} />

          <div>
            <Label>Principal's Comment (AI Assisted)</Label>
            <div className="mt-2">
                <SubmitButton />
            </div>
          </div>

          {principalComment && (
            <Alert className="mt-4">
              <Terminal className="h-4 w-4" />
              <AlertTitle className="font-headline">AI Generated Comment</AlertTitle>
              <AlertDescription>
                <p className="whitespace-pre-wrap">{principalComment}</p>
              </AlertDescription>
            </Alert>
          )}
        </form>
      </div>
    </div>
  );
}
