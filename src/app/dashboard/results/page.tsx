"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReportCard } from "@/components/report-card";
import { students, scores } from "@/lib/data";

export default function ResultsPage() {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(students[0]?.id || null);

  const selectedStudent = students.find(s => s.id === selectedStudentId);
  const studentScores = scores.filter(score => score.studentId === selectedStudentId);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generate & View Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-w-xs">
            <Select
              onValueChange={(value) => setSelectedStudentId(value)}
              defaultValue={selectedStudentId ?? undefined}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a student..." />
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
        </CardContent>
      </Card>

      {selectedStudent && studentScores.length > 0 ? (
        <ReportCard student={selectedStudent} scores={studentScores} />
      ) : (
        selectedStudentId && (
            <Card>
                <CardContent className="pt-6">
                    <p>No scores found for {selectedStudent?.name}. Please enter scores first.</p>
                </CardContent>
            </Card>
        )
      )}
    </div>
  );
}
