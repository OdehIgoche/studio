"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { students, scores } from '@/lib/data';
import { Icons } from '@/components/icons';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import { TraitsTable } from '@/components/report-card/traits-table';
import { CommentsSection } from '@/components/report-card/comments-section';
import { CumulativeReport } from '@/components/cumulative-report';
import type { Score, Student } from '@/lib/types';

export default function PrintResult() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const studentId = searchParams.get('studentId');
  const term = searchParams.get('term') as "FIRST TERM" | "SECOND TERM" | "THIRD TERM" || "SECOND TERM";
  
  const [principalSignature, setPrincipalSignature] = useState<string | null>(null);
  const [teacherSignature, setTeacherSignature] = useState<string | null>(null);
  const [characterTraits, setCharacterTraits] = useState("");
  const [student, setStudent] = useState<Student | undefined>(undefined);
  const [termScores, setTermScores] = useState<Score[]>([]);
  const [allScoresForStudent, setAllScoresForStudent] = useState<Score[]>([]);

  useEffect(() => {
    setPrincipalSignature(localStorage.getItem('principalSignature'));
    setTeacherSignature(localStorage.getItem('teacherSignature'));
    
    if (studentId) {
        const foundStudent = students.find(s => s.id === studentId);
        setStudent(foundStudent);
        if (foundStudent) {
            setTermScores(scores.filter(score => score.studentId === studentId && score.term === term));
            setAllScoresForStudent(scores.filter(score => score.studentId === studentId));
        }
    }

  }, [studentId, term]);

  if (!student) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background gap-4">
            <p>Student not found. Please try again.</p>
            <Link href="/dashboard/results">
                <Button>Back to Results</Button>
            </Link>
        </div>
    )
  }

  const getGradeAndRemark = (score: number) => {
    if (score >= 80) return { grade: "A", remark: "Excellent" };
    if (score >= 65) return { grade: "B", remark: "Very Good" };
    if (score >= 50) return { grade: "C", remark: "Credit" };
    if (score < 50) return { grade: "F", remark: "Fail" };
    return { grade: "F", remark: "Fail" };
  };

  const reportData = termScores.map(score => {
    const total = (score.ca1 ?? 0) + (score.ca2 ?? 0) + (score.ca3 ?? 0) + (score.exam ?? 0);
    const { grade, remark } = getGradeAndRemark(total);
    return { ...score, total, grade, remark };
  });

  const grandTotal = reportData.reduce((acc, item) => acc + item.total, 0);
  const average = reportData.length > 0 ? grandTotal / reportData.length : 0;
  const totalSubjects = reportData.length;
  const maxTotal = totalSubjects * 100;

  const formatPosition = (pos?: number) => {
    if (!pos || pos === 0) return '-';
    const j = pos % 10, k = pos % 100;
    if (j == 1 && k != 11) return pos + "st";
    if (j == 2 && k != 12) return pos + "nd";
    if (j == 3 && k != 13) return pos + "rd";
    return pos + "th";
  };

  return (
    <div className="bg-white text-black p-4 print:p-0 font-sans">
      <div id="report-card-container">
        <div id="report-card" className="max-w-[900px] mx-auto border-2 border-black text-[12px] leading-tight">

          {/* HEADER */}
          <div className="flex items-center justify-between border-b-2 border-black p-2">
              <Icons.logo className="w-16 h-16 text-primary flex-shrink-0" />
              <div className="flex-grow text-center px-2">
                  <h1 className="text-[18px] font-bold text-orange-600">
                  ANGUS FRASER COLLEGE MAKURDI
                  </h1>
                  <p>No 3 Dagba Shingu Road, Off George Akume Way</p>
                  <p>Makurdi, Benue State.</p>
                  <p>Phone: 07045050632</p>
                  <p>Email: info@angusfrasercollege.com</p>
                  <h2 className="font-bold mt-1">
                  Termly Continuous Assessment Result
                  </h2>
              </div>
              <div className="w-20 h-20 border flex items-center justify-center relative flex-shrink-0">
                  <Image 
                      data-ai-hint="student portrait"
                      src={`https://picsum.photos/seed/${student.id}/80/80`}
                      alt="Student passport" 
                      width={80}
                      height={80}
                  />
              </div>
          </div>

          {/* STUDENT INFO */}
          <div className="space-y-1 border-b-2 border-black p-2">
            <div className="grid grid-cols-2 gap-x-4">
              <p><strong>Admission No:</strong> {student.admissionNo}</p>
              <p><strong>Learner's Name:</strong> {student.name}</p>
            </div>
            <div className="grid grid-cols-4 gap-x-4">
              <p><strong>Term:</strong> {term}</p>
              <p><strong>Class:</strong> {student.class}</p>
              <p><strong>Session:</strong> 2025/2026</p>
              <p><strong>Gender:</strong> {student.gender}</p>
            </div>
          </div>

          {/* TABLE */}
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-black bg-muted/50">
                {[
                  "SUBJECTS", "CA1", "CA2", "CA3", "Exam", "Term Total", "Highest", "Lowest", "Average", "Position", "Grade", "Remark",
                ].map((h, i) => (
                  <th key={i} className="border border-black px-1 text-left font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reportData.map(item => (
                  <tr key={item.subjectId}>
                    <td className="border border-black px-1">{item.subjectName}</td>
                    <td className="border border-black px-1 text-center">{item.ca1?.toFixed(2) ?? '-'}</td>
                    <td className="border border-black px-1 text-center">{item.ca2?.toFixed(2) ?? '-'}</td>
                    <td className="border border-black px-1 text-center">{item.ca3?.toFixed(2) ?? '-'}</td>
                    <td className="border border-black px-1 text-center">{item.exam?.toFixed(2) ?? '-'}</td>
                    <td className="border border-black px-1 text-center font-bold">{item.total.toFixed(2)}</td>
                    <td className="border border-black px-1 text-center">{item.highestInClass?.toFixed(2) ?? '-'}</td>
                    <td className="border border-black px-1 text-center">{item.lowestInClass?.toFixed(2) ?? '-'}</td>
                    <td className="border border-black px-1 text-center">{item.classAverage?.toFixed(2) ?? '-'}</td>
                    <td className="border border-black px-1 text-center">{formatPosition(item.positionInClass)}</td>
                    <td className="border border-black px-1 text-center">{item.grade}</td>
                    <td className="border border-black px-1">{item.remark}</td>
                  </tr>
              ))}
            </tbody>
          </table>

          {/* SUMMARY */}
          <div className="grid grid-cols-3 border-t-2 border-black p-2">
            <p><strong>Number of Subjects:</strong> {totalSubjects}</p>
            <p><strong>Scores Obtainable:</strong> {maxTotal.toFixed(2)}</p>
            <p><strong>Scores Obtained:</strong> {grandTotal.toFixed(2)}</p>
            <p><strong>Average:</strong> {average.toFixed(2)}</p>
            <p><strong>Position:</strong> 9th</p>
            <p><strong>Out of:</strong> 17</p>
            <p><strong>Term Started:</strong> 12/01/2026</p>
            <p><strong>Term Ended:</strong> 27/03/2026</p>
            <p><strong>Next Term Begins:</strong> 20/04/2026</p>
          </div>

          <TraitsTable isStudentView={true} onTraitsChange={setCharacterTraits} />
          
          <CommentsSection 
              student={student} 
              scores={termScores} 
              characterTraits={characterTraits} 
              isStudentView={true}
              principalSignatureUrl={principalSignature}
              teacherSignatureUrl={teacherSignature}
          />

          {/* FOOTER */}
          <div className="border-t-2 border-black text-center p-2 text-[11px] font-bold">
            Key to Grading: A - Excellent (80 - 100), B - Very Good (65 -79), C - Credit (50 - 64), F-Fail (49 - 0)
          </div>
        </div>

        {term === 'THIRD TERM' && allScoresForStudent.length > 0 && (
            <CumulativeReport student={student} allScores={allScoresForStudent} />
        )}
      </div>
      {/* ACTION BUTTONS */}
      <div className="text-center p-4 print:hidden flex justify-center gap-4">
        <Button onClick={() => window.print()}>
          <Download className="mr-2 h-4 w-4" />
          Save as PDF
        </Button>
        <Button variant="outline" onClick={() => router.push('/dashboard/results')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Results
        </Button>
      </div>
    </div>
  );
}
