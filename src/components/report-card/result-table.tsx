import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Score } from "@/lib/types";

export type ReportData = Score & {
    total: number;
    grade: string;
    remark: string;
}

export function ResultTable({ reportData }: { reportData: ReportData[] }) {
  return (
    <div className="overflow-x-auto">
      <h3 className="font-headline text-lg font-semibold mb-2">Academic Performance</h3>
      <div className="border rounded-lg">
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead className="font-bold">Subject</TableHead>
                <TableHead className="text-center">CA1 (20)</TableHead>
                <TableHead className="text-center">CA2 (20)</TableHead>
                <TableHead className="text-center">CA3 (20)</TableHead>
                <TableHead className="text-center">Exam (40)</TableHead>
                <TableHead className="text-center font-bold">Total (100)</TableHead>
                <TableHead className="text-center">Grade</TableHead>
                <TableHead>Remark</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {reportData.map(item => (
                <TableRow key={item.subjectId}>
                <TableCell className="font-medium">{item.subjectName}</TableCell>
                <TableCell className="text-center">{item.ca1 ?? "-"}</TableCell>
                <TableCell className="text-center">{item.ca2 ?? "-"}</TableCell>
                <TableCell className="text-center">{item.ca3 ?? "-"}</TableCell>
                <TableCell className="text-center">{item.exam ?? "-"}</TableCell>
                <TableCell className="text-center font-bold">{item.total}</TableCell>
                <TableCell className="text-center">{item.grade}</TableCell>
                <TableCell>{item.remark}</TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
      </div>
    </div>
  );
}
