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
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  getResultCode,
  claimResultCode,
  hasStudentClaimedCode,
  getStudentByAdmissionNo,
  getScoresForStudent,
} from "@/lib/firebase-db";

export default function StudentResultPage() {
  const [accessCode, setAccessCode] = useState("");
  const [admissionNo, setAdmissionNo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const code = accessCode.trim().toUpperCase();
    const admission = admissionNo.trim();

    try {
      // 1. Validate the code exists in Firestore
      const resultCode = await getResultCode(code);
      if (!resultCode) {
        setError("Invalid result access code.");
        return;
      }

      // 2. Find student by admission number
      const student = await getStudentByAdmissionNo(admission);
      if (!student) {
        setError("No student found with that admission number.");
        return;
      }

      // 3. Check if code is already claimed
      if (resultCode.claimedByStudentId) {
        if (resultCode.claimedByStudentId === student.id) {
          // Same student re-using their code — allow it
          router.push(`/results/print?studentId=${student.id}`);
          return;
        } else {
          setError("This access code has already been used by another student.");
          return;
        }
      }

      // 4. Code is unclaimed — check if this student already claimed a different code
      const alreadyClaimed = await hasStudentClaimedCode(student.id);
      if (alreadyClaimed) {
        setError("You have already used a different code to check your result.");
        return;
      }

      // 5. Check student has scores
      const scores = await getScoresForStudent(student.id);
      if (scores.length === 0) {
        setError(`No scores found for ${student.name}. Please contact administration.`);
        return;
      }

      // 6. Claim the code and redirect
      await claimResultCode(code, student.id);
      router.push(`/results/print?studentId=${student.id}`);

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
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
                placeholder="e.g. A1B2C3"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                required
                className="uppercase"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admissionNo">Admission Number</Label>
              <Input
                id="admissionNo"
                type="text"
                placeholder="e.g. ST001"
                value={admissionNo}
                onChange={(e) => setAdmissionNo(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading
                ? <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                : null}
              Check Result
            </Button>
          </form>

          {error && (
            <p className="text-sm font-medium text-destructive mt-4 text-center">
              {error}
            </p>
          )}
        </CardContent>
        <CardFooter />
      </Card>
    </div>
  );
}
