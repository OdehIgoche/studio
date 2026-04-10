import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Score } from "@/lib/types";

export type ReportData = Score & {
    total: number;
    grade: string;
    remark: string;
}

const formatPosition = (pos?: number) => {
    if (!pos || pos === 0) return '-';
    const j = pos % 10, k = pos % 100;
    if (j == 1 && k != 11) return pos + "st";
    if (j == 2 && k != 12) return pos + "nd";
    if (j == 3 && k != 13) return pos + "rd";
    return pos + "th";
};

export function ResultTable({ reportData }: { reportData: ReportData[] }) {
  return (
    <div className="w-full">
      <h3 className="font-headline text-lg font-semibold mb-2 print:hidden">Academic Performance</h3>
      <div className="border rounded-lg">
        <Table className="w-full text-[10px] [&_th]:p-1 [&_td]:p-1 sm:text-xs print:[&_td]:p-1 print:[&_th]:p-1 print:[&_td]:text-[10px] print:[&_th]:text-[10px] print:[&_th]:font-bold">
            <TableHeader>
            <TableRow className="bg-muted/50">
                <TableHead className="font-bold print:w-[150px]">Subject</TableHead>
                <TableHead className="text-center">CA1<br/>(20)</TableHead>
                <TableHead className="text-center">CA2<br/>(20)</TableHead>
                <TableHead className="text-center">CA3<br/>(20)</TableHead>
                <TableHead className="text-center">Exam<br/>(40)</TableHead>
                <TableHead className="text-center font-bold">Total<br/>(100)</TableHead>
                <TableHead className="text-center">Class<br/>Avg</TableHead>
                <TableHead className="text-center">Highest<br/>in Class</TableHead>
                <TableHead className="text-center">Lowest<br/>in Class</TableHead>
                <TableHead className="text-center">Subject<br/>Position</TableHead>
                <TableHead className="text-center">Grade</TableHead>
                <TableHead>Remark</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {reportData.map(item => (
                <TableRow key={item.subjectId}>
                <TableCell className="font-medium whitespace-nowrap">{item.subjectName}</TableCell>
                <TableCell className="text-center">{item.ca1 ?? "-"}</TableCell>
                <TableCell className="text-center">{item.ca2 ?? "-"}</TableCell>
                <TableCell className="text-center">{item.ca3 ?? "-"}</TableCell>
                <TableCell className="text-center">{item.exam ?? "-"}</TableCell>
                <TableCell className="text-center font-bold">{item.total}</TableCell>
                <TableCell className="text-center">{item.classAverage?.toFixed(1) ?? "-"}</TableCell>
                <TableCell className="text-center">{item.highestInClass ?? "-"}</TableCell>
                <TableCell className="text-center">{item.lowestInClass ?? "-"}</TableCell>
                <TableCell className="text-center">{formatPosition(item.positionInClass)}</TableCell>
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
