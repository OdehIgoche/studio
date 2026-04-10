import type { ReportData } from "./result-table";

export function SummaryCard({ reportData }: { reportData: ReportData[] }) {
  const grandTotal = reportData.reduce((acc, item) => acc + item.total, 0);
  const average = reportData.length > 0 ? grandTotal / reportData.length : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
      <div className="bg-muted p-3 rounded-lg"><strong>Total Score:</strong> {grandTotal} / {reportData.length * 100}</div>
      <div className="bg-muted p-3 rounded-lg"><strong>Overall Average:</strong> {average.toFixed(2)}%</div>
      <div className="bg-muted p-3 rounded-lg"><strong>Position in Class:</strong> 1st of 30 (Placeholder)</div>
    </div>
  );
}
