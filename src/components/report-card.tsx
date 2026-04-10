"use client";

import { useState } from "react";
import type { Student, Score } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "./ui/button";

import { ResultHeader } from "./report-card/result-header";
import { StudentInfo } from "./report-card/student-info";
import { ResultTable, type ReportData } from "./report-card/result-table";
import { SummaryCard } from "./report-card/summary-card";
import { TraitsTable } from "./report-card/traits-table";
import { CommentsSection } from "./report-card/comments-section";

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

export function ReportCard({ student, scores, isStudentView = false }: ReportCardProps) {
  const [characterTraits, setCharacterTraits] = useState(
    "Affective Traits: Punctuality (4/5), Attendance (5/5), Reliability (4/5), Neatness (3/5). Psychomotor Skills: Handwriting (4/5), Sports & Games (3/5), Handling of Tools (5/5), Drawing & Painting (2/5)."
  );

  const reportData: ReportData[] = scores.map(score => {
    const total = (score.ca1 ?? 0) + (score.ca2 ?? 0) + (score.ca3 ?? 0) + (score.exam ?? 0);
    const { grade, remark } = getGrade(total);
    return { ...score, total, grade, remark };
  });

  return (
    <>
      <div className="w-full max-w-5xl mx-auto mb-4 flex justify-end no-print">
        <Button onClick={() => window.print()}>Print Report</Button>
      </div>
      <Card className="w-full max-w-5xl mx-auto print:shadow-none print:border-none" id="printable-report">
        <style>
          {`
            @media print {
              body * {
                visibility: hidden;
              }
              #printable-report, #printable-report * {
                visibility: visible;
              }
              #printable-report {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                border: none;
                box-shadow: none;
                padding: 0;
                margin: 0;
              }
              .no-print {
                  display: none !important;
              }
              @page {
                size: A4;
                margin: 40px;
              }
            }
          `}
        </style>
        <CardHeader className="print:p-0">
          <ResultHeader />
        </CardHeader>
        <CardContent className="space-y-4 print:p-0 print:space-y-2">
          <StudentInfo student={student} />
          <ResultTable reportData={reportData} />
          <SummaryCard reportData={reportData} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <TraitsTable isStudentView={isStudentView} onTraitsChange={setCharacterTraits} />
          </div>
          <CommentsSection 
            student={student} 
            scores={scores} 
            characterTraits={characterTraits} 
            isStudentView={isStudentView} 
          />
        </CardContent>
        <CardFooter className="flex justify-between text-xs text-muted-foreground pt-4 print:pt-2">
          <p>Generated on: {new Date().toLocaleDateString()}</p>
          <p>Angus Fraser College Makurdi</p>
        </CardFooter>
      </Card>
    </>
  );
}
