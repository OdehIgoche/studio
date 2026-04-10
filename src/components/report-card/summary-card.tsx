import type { ReportData } from "./result-table";

export function SummaryCard({ reportData }: { reportData: ReportData[] }) {
  const grandTotal = reportData.reduce((acc, item) => acc + item.total, 0);
  const average = reportData.length > 0 ? grandTotal / reportData.length : 0;
  const totalSubjects = reportData.length;
  const maxTotal = totalSubjects * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm border-y py-2">
      <table className="w-full">
        <tbody className="[&_td]:py-1 [&_td:nth-child(odd)]:pr-4 [&_td:nth-child(odd)]:font-medium">
          <tr>
            <td>Total Marks Obtained:</td>
            <td className="font-semibold">{grandTotal} out of {maxTotal}</td>
          </tr>
          <tr>
            <td>Overall Average:</td>
            <td className="font-semibold">{average.toFixed(2)}%</td>
          </tr>
           <tr>
            <td>Position in Class:</td>
            <td className="font-semibold">1st of 30 (Placeholder)</td>
          </tr>
        </tbody>
      </table>
      <table className="w-full">
        <tbody className="[&_td]:py-1 [&_td:nth-child(odd)]:pr-4 [&_td:nth-child(odd)]:font-medium">
           <tr>
            <td>Term Ends:</td>
            <td className="font-semibold">December 15, 2023</td>
          </tr>
           <tr>
            <td>Next Term Begins:</td>
            <td className="font-semibold">January 8, 2024</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
