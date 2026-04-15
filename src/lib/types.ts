export type NavItem = {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
};

export type Student = {
  id: string;
  name: string;
  admissionNo: string;
  class: string;
  gender?: string;
};

export type Subject = {
  id: string;
  name: string;
  classes?: string[];
};

export type Score = {
  studentId: string;
  subjectId: string;
  subjectName: string;
  term: "FIRST TERM" | "SECOND TERM" | "THIRD TERM";
  ca1?: number;
  ca2?: number;
  ca3?: number;
  exam?: number;
  classAverage?: number;
  highestInClass?: number;
  lowestInClass?: number;
  positionInClass?: number;
};
