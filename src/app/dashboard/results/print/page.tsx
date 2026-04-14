"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { students, scores } from '@/lib/data';
import { Icons } from '@/components/icons';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';

export default function PrintResult() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const studentId = searchParams.get('studentId');
  const [principalSignature, setPrincipalSignature] = useState<string | null>(null);
  const [teacherSignature, setTeacherSignature] = useState<string | null>(null);

  useEffect(() => {
    setPrincipalSignature(localStorage.getItem('principalSignature'));
    setTeacherSignature(localStorage.getItem('teacherSignature'));
  }, []);

  const student = students.find(s => s.id === studentId);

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

  const studentScores = scores.filter(score => score.studentId === studentId);

  const reportData = studentScores.map(score => {
    const total = (score.ca1 ?? 0) + (score.ca2 ?? 0) + (score.ca3 ?? 0) + (score.exam ?? 0);
    return { ...score, total };
  });

  const grandTotal = reportData.reduce((acc, item) => acc + item.total, 0);
  const average = reportData.length > 0 ? grandTotal / reportData.length : 0;
  const totalSubjects = reportData.length;
  const maxTotal = totalSubjects * 100;

  const getGradeAndRemark = (score: number) => {
    if (score >= 80) return { grade: "A", remark: "Excellent" };
    if (score >= 65) return { grade: "B", remark: "Very Good" };
    if (score >= 50) return { grade: "C", remark: "Credit" };
    if (score < 50) return { grade: "F", remark: "Fail" };
    return { grade: "F", remark: "Fail" };
  };

  return (
    <div className="bg-white text-black p-4 print:p-0 font-sans">
      <div className="max-w-[900px] mx-auto border-2 border-black text-[12px] leading-tight">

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
            <p><strong>Term:</strong> SECOND TERM</p>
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
            {reportData.map(item => {
               const { grade, remark } = getGradeAndRemark(item.total);
               return (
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
                  <td className="border border-black px-1 text-center">{item.positionInClass ? `${item.positionInClass}${['st', 'nd', 'rd'][((item.positionInClass+90)%100-10)%10-1]||'th'}`: '-'}</td>
                  <td className="border border-black px-1 text-center">{grade}</td>
                  <td className="border border-black px-1">{remark}</td>
                </tr>
               )
            })}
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

        {/* TRAITS */}
        <div className="border-t-2 border-black p-2">
          <p className="font-bold text-center mb-1">
            General character Traits - keys: 5 - Excellent, 4 - Very Good, 3 - Good, 2 - Fair, 1 - Poor
          </p>
          <div className="grid grid-cols-3 gap-2">
            <p>Punctuality: 4</p>
            <p>Sense of Responsibility: 3</p>
            <p>Organisational Ability: 4</p>
            <p>Neatness: 4</p>
            <p>Communication Skills: 4</p>
            <p>Initiative: 3</p>
            <p>Politeness: 4</p>
            <p>Relationship with Teacher: 4</p>
            <p>Class Attendance: 4</p>
            <p>Handwriting: 3</p>
            <p>Sports: 5</p>
            <p>Health: 4</p>
          </div>
        </div>

        {/* COMMENTS */}
        <div className="border-t-2 border-black p-2 grid grid-cols-2 gap-4">
          <div>
            <p className="font-bold">Class Teacher's Comment/Signature</p>
            <p className="text-xs italic min-h-[20px]">Good performance. Keep it up.</p>
            <div className="h-10 border-b border-black mt-2 relative">
              {teacherSignature && (
                <Image src={teacherSignature} alt="Teacher's Signature" layout="fill" objectFit="contain" objectPosition="left bottom" />
              )}
            </div>
          </div>
          <div>
            <p className="font-bold">Principal's Comment/Signature</p>
            <p className="text-xs italic min-h-[20px]">Very good. Keep soaring.</p>
            <div className="h-10 border-b border-black mt-2 relative">
              {principalSignature && (
                <Image src={principalSignature} alt="Principal's Signature" layout="fill" objectFit="contain" objectPosition="left bottom" />
              )}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="border-t-2 border-black text-center p-2 text-[11px] font-bold">
          Key to Grading: A - Excellent (80 - 100), B - Very Good (65 -79), C - Credit (50 - 64), F-Fail (49 - 0)
        </div>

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
