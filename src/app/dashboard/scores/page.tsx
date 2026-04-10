"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { students, subjects } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

export default function ScoresPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save data.
    toast({
      title: "Scores Submitted",
      description: "The student's scores have been recorded.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline">Enter Student Scores</CardTitle>
        <CardDescription>
          Fill in the assessment scores for a student in a specific subject.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="student">Student</Label>
              <Select name="studentId">
                <SelectTrigger id="student">
                  <SelectValue placeholder="Select a student" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select name="subjectId">
                <SelectTrigger id="subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label className="text-base font-medium">Continuous Assessment (CA)</Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
              <div className="space-y-2">
                <Label htmlFor="ca1">CA 1 (20)</Label>
                <Input id="ca1" type="number" min="0" max="20" placeholder="e.g., 18" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ca2">CA 2 (20)</Label>
                <Input id="ca2" type="number" min="0" max="20" placeholder="e.g., 15" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ca3">CA 3 (20)</Label>
                <Input id="ca3" type="number" min="0" max="20" placeholder="e.g., 20" />
              </div>
            </div>
          </div>
          <div>
            <Label className="text-base font-medium">Examination</Label>
            <div className="mt-2">
              <div className="space-y-2">
                <Label htmlFor="exam">Exam (40)</Label>
                <Input id="exam" type="number" min="0" max="40" placeholder="e.g., 35" />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit">Save Scores</Button>
        </CardFooter>
      </form>
    </Card>
  );
}
