"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ReportCard } from "@/components/report-card";
import { Button } from "@/components/ui/button";
import { students, scores } from "@/lib/data";
import type { Student } from "@/lib/types";
import { Printer } from "lucide-react";

export default function ResultsPage() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null
  );

  const selectedStudent = students.find((s) => s.id === selectedStudentId);
  const studentScores = scores.filter(
    (score) => score.studentId === selectedStudentId
  );

  const groupedStudents = students.reduce((acc, student) => {
    const { class: className } = student;
    if (!acc[className]) {
      acc[className] = [];
    }
    acc[className].push(student);
    return acc;
  }, {} as Record<string, Student[]>);

  const sortedClasses = Object.keys(groupedStudents).sort((a, b) =>
    a.localeCompare(b)
  );

  const basicClasses = sortedClasses.filter(c => c.startsWith('BASIC'));
  const seniorClasses = sortedClasses.filter(c => c.startsWith('SS'));

  const handleClassChange = (value: string) => {
    setSelectedClass(value);
    setSelectedStudentId(null); // Reset student selection when class changes
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generate & View Reports</CardTitle>
          <CardDescription>
            Select a class, then a student to view and generate their report card. Use the "Print View" button for a detailed, printable version.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-4">
          <div className="grid md:grid-cols-2 gap-4 max-w-md">
            <Select onValueChange={handleClassChange} value={selectedClass ?? ""}>
              <SelectTrigger>
                <SelectValue placeholder="Select a class..." />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>BASIC</SelectLabel>
                  {basicClasses.map((className) => (
                    <SelectItem key={className} value={className}>
                      {className}
                    </SelectItem>
                  ))}
                </SelectGroup>
                <SelectGroup>
                  <SelectLabel>SS</SelectLabel>
                  {seniorClasses.map((className) => (
                    <SelectItem key={className} value={className}>
                      {className}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select
              onValueChange={(value) => setSelectedStudentId(value)}
              value={selectedStudentId ?? ""}
              disabled={!selectedClass}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a student..." />
              </SelectTrigger>
              <SelectContent>
                {selectedClass && groupedStudents[selectedClass] ? (
                  <SelectGroup>
                    <SelectLabel>{selectedClass}</SelectLabel>
                    {groupedStudents[selectedClass].map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                ) : (
                  <div className="p-2 text-sm text-center text-muted-foreground">
                    Please select a class first.
                  </div>
                )}
              </SelectContent>
            </Select>
          </div>
          {selectedStudentId && (
            <Link href={`/results/print?studentId=${selectedStudentId}`} passHref>
              <Button asChild variant="outline">
                <a>
                  <Printer className="mr-2 h-4 w-4" />
                  Print View
                </a>
              </Button>
            </Link>
          )}
        </CardContent>
      </Card>

      {selectedStudentId ? (
        selectedStudent && studentScores.length > 0 ? (
          <ReportCard student={selectedStudent} scores={studentScores} />
        ) : (
          <Card>
            <CardContent className="pt-6">
              <p>
                No scores found for {selectedStudent?.name}. Please enter scores
                first.
              </p>
            </CardContent>
          </Card>
        )
      ) : selectedClass ? (
        <Card>
          <CardContent className="pt-6">
            <p>
              Please select a student from {selectedClass} to view their report
              card.
            </p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
