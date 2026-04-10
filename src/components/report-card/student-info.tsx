import type { Student } from "@/lib/types";

export function StudentInfo({ student }: { student: Student }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2 py-4 text-sm border-t border-b">
      <div><strong>Student Name:</strong> {student.name}</div>
      <div><strong>Admission No:</strong> {student.admissionNo}</div>
      <div><strong>Class:</strong> {student.class}</div>
      <div><strong>Session:</strong> 2023/2024 (Placeholder)</div>
    </div>
  );
}
