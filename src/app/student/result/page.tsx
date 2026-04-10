"use client";

import { useState } from "react";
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
import { Icons } from "@/components/icons";
import { students, scores } from "@/lib/data";
import { ReportCard } from "@/components/report-card";
import type { Student, Score } from "@/lib/types";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function StudentResultPage() {
  const [admissionNo, setAdmissionNo] = useState("");
  const [student, setStudent] = useState<Student | null>(null);
  const [studentScores, setStudentScores] = useState<Score[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStudent(null);
    setStudentScores([]);

    if (!admissionNo) {
        setError("Please enter an admission number.");
        return;
    }

    const foundStudent = students.find(
      (s) => s.admissionNo.toLowerCase() === admissionNo.toLowerCase()
    );

    if (foundStudent) {
      const foundScores = scores.filter(
        (score) => score.studentId === foundStudent.id
      );
      if (foundScores.length > 0) {
        setStudent(foundStudent);
        setStudentScores(foundScores);
      } else {
        setError(`No scores found for ${foundStudent.name}. Please enter scores first.`);
      }
    } else {
      setError("No student found with that admission number.");
    }
  };

  if (student && studentScores.length > 0) {
    return (
        <div className="container mx-auto p-4 md:p-6 min-h-screen flex flex-col">
            <div className="w-full">
                <Button variant="outline" onClick={() => { setStudent(null); setAdmissionNo(""); }}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Check another result
                </Button>
            </div>
            <div className="flex-grow flex items-center justify-center py-6">
                <ReportCard student={student} scores={studentScores} isStudentView={true} />
            </div>
        </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm relative">
        <CardHeader className="text-center pt-12">
          <Link href="/" className="absolute top-4 left-4">
            <Button variant="ghost" size="icon" aria-label="Back to home">
                <ArrowLeft />
            </Button>
          </Link>
          <div className="flex justify-center items-center mb-4">
            <Icons.logo className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">
            Check Your Result
          </CardTitle>
          <CardDescription>
            Enter your admission number to view your report card.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admissionNo">Admission Number</Label>
              <Input
                id="admissionNo"
                type="text"
                placeholder="e.g., ST001"
                value={admissionNo}
                onChange={(e) => setAdmissionNo(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Check Result
            </Button>
          </form>
          {error && (
            <p className="text-sm font-medium text-destructive mt-4 text-center">{error}</p>
          )}
        </CardContent>
        <CardFooter />
      </Card>
    </div>
  );
}
