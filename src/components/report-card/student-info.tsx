import type { Student } from "@/lib/types";
import Image from "next/image";

export function StudentInfo({ student }: { student: Student }) {
  return (
    <div className="flex justify-between items-start py-4 border-y text-sm">
      <table className="w-full">
        <tbody className="[&_td]:py-1 [&_td:nth-child(odd)]:pr-4 [&_td:nth-child(even)]:font-semibold [&_td:nth-child(even)]:text-left text-right">
          <tr>
            <td><strong>Student Name:</strong></td>
            <td>{student.name}</td>
            <td className="pl-8"><strong>Admission No:</strong></td>
            <td>{student.admissionNo}</td>
          </tr>
          <tr>
            <td><strong>Class:</strong></td>
            <td>{student.class}</td>
            <td className="pl-8"><strong>Gender:</strong></td>
            <td>{student.gender ?? 'N/A'}</td>
          </tr>
          <tr>
            <td><strong>Session:</strong></td>
            <td>2023/2024</td>
            <td className="pl-8"><strong>Term:</strong></td>
            <td>First Term</td>
          </tr>
        </tbody>
      </table>
      <div className="ml-4 flex-shrink-0">
        <Image 
          data-ai-hint="student portrait"
          src={`https://picsum.photos/seed/${student.id}/100/120`} 
          alt="Student passport" 
          width={100} 
          height={120} 
          className="border-2 border-primary" 
        />
      </div>
    </div>
  );
}
