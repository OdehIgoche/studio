import type { Student, Subject, Score } from './types';

export const students: Student[] = [
  { id: '1', name: 'Michael Chen', admissionNo: 'ST001', class: 'Grade 10A' },
  { id: '2', name: 'Sophia Rodriguez', admissionNo: 'ST002', class: 'Grade 10A' },
  { id: '3', name: 'David Kim', admissionNo: 'ST003', class: 'Grade 10B' },
  { id: '4', name: 'Emily White', admissionNo: 'ST004', class: 'Grade 11A' },
  { id: '5', name: 'James Johnson', admissionNo: 'ST005', class: 'Grade 11B' },
];

export const subjects: Subject[] = [
  { id: '1', name: 'Mathematics' },
  { id: '2', name: 'English Language' },
  { id: '3', name: 'Physics' },
  { id: '4', name: 'Chemistry' },
  { id: '5', name: 'Biology' },
  { id: '6', name: 'History' },
];

export const scores: Score[] = [
  // Michael Chen's scores
  { studentId: '1', subjectId: '1', subjectName: 'Mathematics', ca1: 18, ca2: 19, ca3: 20, exam: 35 },
  { studentId: '1', subjectId: '2', subjectName: 'English Language', ca1: 15, ca2: 16, ca3: 17, exam: 30 },
  { studentId: '1', subjectId: '3', subjectName: 'Physics', ca1: 20, ca2: 20, ca3: 19, exam: 38 },
  { studentId: '1', subjectId: '4', subjectName: 'Chemistry', ca1: 17, ca2: 18, ca3: 18, exam: 32 },
  { studentId: '1', subjectId: '5', subjectName: 'Biology', ca1: 16, ca2: 17, ca3: 15, exam: 28 },
  { studentId: '1', subjectId: '6', subjectName: 'History', ca1: 19, ca2: 18, ca3: 20, exam: 36 },

  // Sophia Rodriguez's scores
  { studentId: '2', subjectId: '1', subjectName: 'Mathematics', ca1: 14, ca2: 15, ca3: 16, exam: 25 },
  { studentId: '2', subjectId: '2', subjectName: 'English Language', ca1: 19, ca2: 20, ca3: 18, exam: 38 },
  { studentId: '2', subjectId: '3', subjectName: 'Physics', ca1: 16, ca2: 15, ca3: 17, exam: 29 },
  { studentId: '2', subjectId: '4', subjectName: 'Chemistry', ca1: 18, ca2: 17, ca3: 19, exam: 33 },
  { studentId: '2', subjectId: '5', subjectName: 'Biology', ca1: 19, ca2: 19, ca3: 18, exam: 35 },
  { studentId: '2', subjectId: '6', subjectName: 'History', ca1: 20, ca2: 20, ca3: 20, exam: 40 },
];
