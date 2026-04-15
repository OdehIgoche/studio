"use client";

import type { Student, Score } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type CumulativeReportProps = {
    student: Student;
    allScores: Score[];
};

type CumulativeSubjectData = {
    subjectName: string;
    firstTerm?: number;
    secondTerm?: number;
    thirdTerm?: number;
    sessionAverage: number;
    grade: string;
    remark: string;
}

const getGradeAndRemark = (score: number) => {
    if (score >= 80) return { grade: "A", remark: "Excellent" };
    if (score >= 65) return { grade: "B", remark: "Very Good" };
    if (score >= 50) return { grade: "C", remark: "Credit" };
    if (score < 50) return { grade: "F", remark: "Fail" };
    return { grade: "F", remark: "Fail" };
};

export function CumulativeReport({ student, allScores }: CumulativeReportProps) {
    const scoresBySubject = allScores.reduce((acc, score) => {
        if (!acc[score.subjectName]) {
            acc[score.subjectName] = [];
        }
        acc[score.subjectName].push(score);
        return acc;
    }, {} as Record<string, Score[]>);

    const cumulativeData: CumulativeSubjectData[] = Object.values(scoresBySubject).map((subjectScores) => {
        const subjectName = subjectScores[0].subjectName;
        const termScores: Record<string, number> = {};
        let totalScore = 0;
        let termCount = 0;

        subjectScores.forEach(score => {
            const termTotal = (score.ca1 ?? 0) + (score.ca2 ?? 0) + (score.ca3 ?? 0) + (score.exam ?? 0);
            if (!termScores[score.term]) {
                termScores[score.term] = termTotal;
                totalScore += termTotal;
                termCount++;
            }
        });

        const sessionAverage = termCount > 0 ? totalScore / termCount : 0;
        const { grade, remark } = getGradeAndRemark(sessionAverage);

        return {
            subjectName,
            firstTerm: termScores['FIRST TERM'],
            secondTerm: termScores['SECOND TERM'],
            thirdTerm: termScores['THIRD TERM'],
            sessionAverage,
            grade,
            remark,
        };
    });

    const grandTotalSubjects = cumulativeData.reduce((acc, item) => acc + item.sessionAverage, 0);
    const overallSessionAverage = cumulativeData.length > 0 ? grandTotalSubjects / cumulativeData.length : 0;

    return (
        <div className="mt-8 break-before-page">
            <div className="max-w-[900px] mx-auto border-2 border-black text-[12px] leading-tight font-sans bg-white text-black">
                <div className="p-2 border-b-2 border-black bg-muted/50 text-center">
                    <h2 className="font-bold text-base">CUMULATIVE SESSION REPORT</h2>
                    <p><strong>Session:</strong> 2025/2026</p>
                </div>
                
                <Table className="w-full border-collapse">
                    <TableHeader>
                        <TableRow className="border-b-2 border-black bg-muted/50">
                            {["SUBJECTS", "1ST TERM", "2ND TERM", "3RD TERM", "SESSION AVG", "GRADE", "REMARK"].map(h => (
                                <TableHead key={h} className="border border-black px-1 h-auto text-left font-bold">{h}</TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cumulativeData.map(item => (
                            <TableRow key={item.subjectName}>
                                <TableCell className="border border-black px-1 py-1">{item.subjectName}</TableCell>
                                <TableCell className="border border-black px-1 py-1 text-center">{item.firstTerm?.toFixed(2) ?? '-'}</TableCell>
                                <TableCell className="border border-black px-1 py-1 text-center">{item.secondTerm?.toFixed(2) ?? '-'}</TableCell>
                                <TableCell className="border border-black px-1 py-1 text-center">{item.thirdTerm?.toFixed(2) ?? '-'}</TableCell>
                                <TableCell className="border border-black px-1 py-1 text-center font-bold">{item.sessionAverage.toFixed(2)}</TableCell>
                                <TableCell className="border border-black px-1 py-1 text-center">{item.grade}</TableCell>
                                <TableCell className="border border-black px-1 py-1">{item.remark}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                
                <div className="grid grid-cols-2 border-t-2 border-black p-2">
                    <p><strong>Total Average Score:</strong> {grandTotalSubjects.toFixed(2)}</p>
                    <p><strong>Overall Session Average:</strong> {overallSessionAverage.toFixed(2)}%</p>
                </div>

                <div className="border-t-2 border-black p-2">
                    <p className="font-bold">Principal's Session Comment:</p>
                    <p className="text-xs italic min-h-[20px]">An outstanding performance throughout the session. Well done!</p>
                </div>
            </div>
        </div>
    );
}
