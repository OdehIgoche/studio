import type { Student, Subject, Score } from './types';

const classes = ['BASIC 7A', 'BASIC 7B', 'BASIC 8A', 'BASIC 8B', 'BASIC 9A', 'BASIC 9B', 'SS1', 'SS2', 'SS3'];
const studentsPerClass = 10;

const generatedStudents: Student[] = [];
let studentIdCounter = 1;

for (const className of classes) {
  for (let i = 0; i < studentsPerClass; i++) {
    generatedStudents.push({
      id: `${studentIdCounter}`,
      name: `Student ${studentIdCounter}`,
      admissionNo: `ST${String(studentIdCounter).padStart(3, '0')}`,
      class: className,
      gender: i % 2 === 0 ? 'Male' : 'Female',
    });
    studentIdCounter++;
  }
}

export const students: Student[] = generatedStudents;

export const subjects: Subject[] = [
  { id: '1', name: 'Mathematics' },
  { id: '2', name: 'English Language' },
  { id: '3', name: 'Physics' },
  { id: '4', name: 'Chemistry' },
  { id: '5', name: 'Biology' },
  { id: '6', name: 'History' },
];

// Scores have been cleared as the student data has been regenerated.
export const scores: Score[] = [];
