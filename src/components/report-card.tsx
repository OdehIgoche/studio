"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Sparkles, Loader2 } from "lucide-react";
import { generateFeedbackAction, type FormState } from "@/lib/actions";
import type { Student, Score } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

type ReportCardProps = {
  student: Student;
  scores: Score[];
  isStudentView?: boolean;
};

const getGrade = (score: number) => {
  if (score >= 90) return { grade: "A+", remark: "Excellent" };
  if (score >= 80) return { grade: "A", remark: "Very Good" };
  if (score >= 70) return { grade: "B", remark: "Good" };
  if (score >= 60) return { grade: "C", remark: "Credit" };
  if (score >= 50) return { grade: "D", remark: "Pass" };
  if (score >= 40) return { grade: "E", remark: "Fair" };
  return { grade: "F", remark: "Fail" };
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Generate Feedback
    </Button>
  );
}

export function ReportCard({ student, scores, isStudentView = false }: ReportCardProps) {
  const { toast } = useToast();
  const [characterTraits, setCharacterTraits] = useState("A well-behaved and diligent student who shows respect for peers and teachers. Participates actively in class discussions.");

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

  const reportData = scores.map(score => {
    const total = (score.ca1 ?? 0) + (score.ca2 ?? 0) + (score.ca3 ?? 0) + (score.exam ?? 0);
    const { grade, remark } = getGrade(total);
    return { ...score, total, grade, remark };
  });

  const grandTotal = reportData.reduce((acc, item) => acc + item.total, 0);
  const average = reportData.length > 0 ? grandTotal / reportData.length : 0;
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Termly Report Card</CardTitle>
        <CardDescription>
          Report for {student.name} ({student.admissionNo}) - Class: {student.class}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold">Subject</TableHead>
                <TableHead className="text-center">CA1 (20)</TableHead>
                <TableHead className="text-center">CA2 (20)</TableHead>
                <TableHead className="text-center">CA3 (20)</TableHead>
                <TableHead className="text-center">Exam (40)</TableHead>
                <TableHead className="text-center font-bold">Total (100)</TableHead>
                <TableHead className="text-center">Grade</TableHead>
                <TableHead>Remark</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportData.map(item => (
                <TableRow key={item.subjectId}>
                  <TableCell>{item.subjectName}</TableCell>
                  <TableCell className="text-center">{item.ca1 ?? "-"}</TableCell>
                  <TableCell className="text-center">{item.ca2 ?? "-"}</TableCell>
                  <TableCell className="text-center">{item.ca3 ?? "-"}</TableCell>
                  <TableCell className="text-center">{item.exam ?? "-"}</TableCell>
                  <TableCell className="text-center font-bold">{item.total}</TableCell>
                  <TableCell className="text-center">{item.grade}</TableCell>
                  <TableCell>{item.remark}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-muted p-3 rounded-lg"><strong>Total Score:</strong> {grandTotal} / {reportData.length * 100}</div>
            <div className="bg-muted p-3 rounded-lg"><strong>Overall Average:</strong> {average.toFixed(2)}%</div>
            <div className="bg-muted p-3 rounded-lg"><strong>Position in Class:</strong> 1st of 30 (Placeholder)</div>
        </div>

        {!isStudentView && (
            <div className="mt-8 space-y-6">
                <h3 className="font-headline text-lg font-semibold">General Comments & Feedback</h3>
                
                <form action={formAction} className="space-y-4">
                    <input type="hidden" name="studentId" value={student.id} />
                    <input type="hidden" name="studentData" value={JSON.stringify(student)} />
                    <input type="hidden" name="scoresData" value={JSON.stringify(scores)} />

                    <div className="space-y-2">
                        <Label htmlFor="character-traits">Character & Behavioural Traits</Label>
                        <Textarea
                            id="character-traits"
                            name="characterTraits"
                            value={characterTraits}
                            onChange={(e) => setCharacterTraits(e.target.value)}
                            rows={3}
                            placeholder="Describe student's character, behavior, and attitude."
                        />
                    </div>
                    
                    <SubmitButton />

                    {state.feedback && (
                    <Alert className="mt-4">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle className="font-headline">AI Generated Feedback</AlertTitle>
                        <AlertDescription>
                        <p className="whitespace-pre-wrap">{state.feedback}</p>
                        </AlertDescription>
                    </Alert>
                    )}
                </form>
            </div>
        )}

      </CardContent>
      <CardFooter className="flex justify-between text-xs text-muted-foreground">
        <p>Generated on: {new Date().toLocaleDateString()}</p>
        <p>Angus Fraser College Makurdi</p>
      </CardFooter>
    </Card>
  );
}
