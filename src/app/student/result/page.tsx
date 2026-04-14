"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { students, scores, resultCodes } from "@/lib/data";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function StudentResultPage() {
  const [accessCode, setAccessCode] = useState("");
  const [admissionNo, setAdmissionNo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!accessCode || !admissionNo) {
      setError("Please enter an access code and admission number.");
      return;
    }
    
    const upperCaseAccessCode = accessCode.toUpperCase();

    // 1. Check if the code is valid at all
    if (!resultCodes.includes(upperCaseAccessCode)) {
      setError("Invalid result access code.");
      return;
    }

    // 2. Check if the admission number is valid
    const foundStudent = students.find(
      (s) => s.admissionNo.toLowerCase() === admissionNo.toLowerCase()
    );
    if (!foundStudent) {
      setError("No student found with that admission number.");
      return;
    }

    // 3. Check localStorage for code claims
    let codeMap: Record<string, string> = {};
    const storedMap = localStorage.getItem("resultCodeMap");
    if (storedMap) {
      try {
        codeMap = JSON.parse(storedMap);
      } catch (e) {
        console.error("Failed to parse resultCodeMap from localStorage", e);
        // If map is corrupt, start fresh
        codeMap = {};
      }
    }

    const claimedByStudentId = codeMap[upperCaseAccessCode];

    if (claimedByStudentId) {
      // Scenario A: Code is already claimed
      if (claimedByStudentId === foundStudent.id) {
        // Correct student is re-using the code, proceed
        router.push(`/results/print?studentId=${foundStudent.id}`);
      } else {
        // Someone else has claimed this code
        setError("This access code has already been used by another student.");
      }
    } else {
      // Scenario B: Code is fresh
      // Optional: Prevent a student from claiming multiple codes.
      const studentHasClaimedCode = Object.values(codeMap).includes(foundStudent.id);
      if (studentHasClaimedCode) {
        setError("You have already used a different code to check your result.");
        return;
      }
      
      // Claim the code for this student
      const newCodeMap = { ...codeMap, [upperCaseAccessCode]: foundStudent.id };
      localStorage.setItem("resultCodeMap", JSON.stringify(newCodeMap));

      // Check if scores exist before redirecting
      const hasScores = scores.some(score => score.studentId === foundStudent.id);
      if (hasScores) {
        router.push(`/results/print?studentId=${foundStudent.id}`);
      } else {
         setError(`No scores found for ${foundStudent.name}. Please contact administration.`);
      }
    }
  };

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
            Enter your access code and admission number.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="accessCode">Result Access Code</Label>
              <Input
                id="accessCode"
                type="text"
                placeholder="e.g., A1B2C3"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                required
                className="uppercase"
              />
            </div>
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
