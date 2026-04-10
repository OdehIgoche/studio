import type { Student, Subject, Score } from './types';

export const students: Student[] = [
  { id: '1', name: 'Michael Chen', admissionNo: 'ST001', class: 'Grade 10A', gender: 'Male' },
  { id: '2', name: 'Sophia Rodriguez', admissionNo: 'ST002', class: 'Grade 10A', gender: 'Female' },
  { id: '3', name: 'David Kim', admissionNo: 'ST003', class: 'Grade 10B', gender: 'Male' },
  { id: '4', name: 'Emily White', admissionNo: 'ST004', class: 'Grade 11A', gender: 'Female' },
  { id: '5', name: 'James Johnson', admissionNo: 'ST005', class: 'Grade 11B', gender: 'Male' },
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
  { studentId: '1', subjectId: '1', subjectName: 'Mathematics', ca1: 18, ca2: 19, ca3: 20, exam: 35, classAverage: 75.5, highestInClass: 98, lowestInClass: 45, positionInClass: 2 },
  { studentId: '1', subjectId: '2', subjectName: 'English Language', ca1: 15, ca2: 16, ca3: 17, exam: 30, classAverage: 72.1, highestInClass: 95, lowestInClass: 50, positionInClass: 5 },
  { studentId: '1', subjectId: '3', subjectName: 'Physics', ca1: 20, ca2: 20, ca3: 19, exam: 38, classAverage: 80.0, highestInClass: 99, lowestInClass: 55, positionInClass: 1 },
  { studentId: '1', subjectId: '4', subjectName: 'Chemistry', ca1: 17, ca2: 18, ca3: 18, exam: 32, classAverage: 78.3, highestInClass: 96, lowestInClass: 48, positionInClass: 3 },
  { studentId: '1', subjectId: '5', subjectName: 'Biology', ca1: 16, ca2: 17, ca3: 15, exam: 28, classAverage: 70.2, highestInClass: 94, lowestInClass: 42, positionInClass: 8 },
  { studentId: '1', subjectId: '6', subjectName: 'History', ca1: 19, ca2: 18, ca3: 20, exam: 36, classAverage: 82.5, highestInClass: 97, lowestInClass: 60, positionInClass: 1 },

  // Sophia Rodriguez's scores
  { studentId: '2', subjectId: '1', subjectName: 'Mathematics', ca1: 14, ca2: 15, ca3: 16, exam: 25, classAverage: 75.5, highestInClass: 98, lowestInClass: 45, positionInClass: 10 },
  { studentId: '2', subjectId: '2', subjectName: 'English Language', ca1: 19, ca2: 20, ca3: 18, exam: 38, classAverage: 72.1, highestInClass: 95, lowestInClass: 50, positionInClass: 2 },
  { studentId: '2', subjectId: '3', subjectName: 'Physics', ca1: 16, ca2: 15, ca3: 17, exam: 29, classAverage: 80.0, highestInClass: 99, lowestInClass: 55, positionInClass: 7 },
  { studentId: '2', subjectId: '4', subjectName: 'Chemistry', ca1: 18, ca2: 17, ca3: 19, exam: 33, classAverage: 78.3, highestInClass: 96, lowestInClass: 48, positionInClass: 4 },
  { studentId: '2', subjectId: '5', subjectName: 'Biology', ca1: 19, ca2: 19, ca3: 18, exam: 35, classAverage: 70.2, highestInClass: 94, lowestInClass: 42, positionInClass: 2 },
  { studentId: '2', subjectId: '6', subjectName: 'History', ca1: 20, ca2: 20, ca3: 20, exam: 40, classAverage: 82.5, highestInClass: 97, lowestInClass: 60, positionInClass: 1 },
];
