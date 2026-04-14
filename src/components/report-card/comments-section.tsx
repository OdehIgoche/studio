"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { generateFeedbackAction, type FormState } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import type { Student, Score } from "@/lib/types";
import Image from "next/image";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="sm">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Generate Comment
    </Button>
  );
}

type CommentsSectionProps = {
  student: Student;
  scores: Score[];
  characterTraits: string;
  isStudentView?: boolean;
  principalSignatureUrl?: string | null;
  teacherSignatureUrl?: string | null;
};

export function CommentsSection({ student, scores, characterTraits, isStudentView = false, principalSignatureUrl, teacherSignatureUrl }: CommentsSectionProps) {
  const { toast } = useToast();
  const [teacherComment, setTeacherComment] = useState("Good performance. Keep it up.");
  const [principalComment, setPrincipalComment] = useState(isStudentView ? "Very good. Keep soaring." : "");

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
    if (state.feedback) {
      setPrincipalComment(state.feedback);
    }
  }, [state, toast]);

  return (
    <div className="border-t-2 border-black p-2 grid grid-cols-2 gap-4">
      <div>
        <p className="font-bold">Teacher's Comment/Signature</p>
         {isStudentView ? (
          <p className="text-xs italic min-h-[20px]">{teacherComment}</p>
        ) : (
          <Textarea
            id="teacher-comment"
            value={teacherComment}
            onChange={(e) => setTeacherComment(e.target.value)}
            rows={2}
            placeholder="Enter teacher's comments here."
            className="mt-1 text-xs italic min-h-[20px] p-1"
          />
        )}
        <div className="h-10 border-b border-black mt-2 relative">
          {teacherSignatureUrl && (
            <Image src={teacherSignatureUrl} alt="Teacher's Signature" fill className="object-contain object-left-bottom" />
          )}
        </div>
      </div>
       <div>
        <form action={formAction} className="space-y-1">
          <input type="hidden" name="studentId" value={student.id} />
          <input type="hidden" name="studentData" value={JSON.stringify(student)} />
          <input type="hidden" name="scoresData" value={JSON.stringify(scores)} />
          <input type="hidden" name="characterTraits" value={characterTraits} />
          <input type="hidden" name="teacherComments" value={teacherComment} />

          <p className="font-bold">Principal's Comment/Signature</p>
          {isStudentView ? (
            <p className="text-xs italic min-h-[20px]">
              {principalComment}
            </p>
          ) : (
            <Textarea
              value={principalComment}
              onChange={(e) => setPrincipalComment(e.target.value)}
              rows={2}
              placeholder="AI-generated comment will appear here."
              className="mt-1 text-xs italic min-h-[20px] p-1"
            />
          )}
          <div className="h-10 border-b border-black mt-2 relative">
            {principalSignatureUrl && (
              <Image src={principalSignatureUrl} alt="Principal's Signature" fill className="object-contain object-left-bottom" />
            )}
          </div>
          
          {!isStudentView && <div className="pt-1"><SubmitButton /></div>}
        </form>
      </div>
    </div>
  );
}
