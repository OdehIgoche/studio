import type { Student, Subject, Score } from './types';

const classes = ['BASIC 7A', 'BASIC 7B', 'BASIC 8A', 'BASIC 8B', 'BASIC 9A', 'BASIC 9B', 'SS1', 'SS2', 'SS3', 'BASIC 8', 'BASIC 9'];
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

const juniorClasses = ['BASIC 7A', 'BASIC 7B', 'BASIC 8A', 'BASIC 8B', 'BASIC 9A', 'BASIC 9B', 'BASIC 8', 'BASIC 9'];
const seniorClasses = ['SS1', 'SS2', 'SS3'];
const allSchoolClasses = [...juniorClasses, ...seniorClasses];

export const subjects: Subject[] = [
  { id: '1', name: 'Mathematics', classes: allSchoolClasses },
  { id: '2', name: 'English Language', classes: allSchoolClasses },
  { id: '3', name: 'Physics', classes: seniorClasses },
  { id: '4', name: 'Chemistry', classes: seniorClasses },
  { id: '5', name: 'Biology', classes: seniorClasses },
  { id: '6', name: 'History', classes: ['SS1', 'SS2', 'SS3'] },
  { id: '7', name: 'Basic Science', classes: juniorClasses },
  { id: '8', name: 'Basic Technology', classes: juniorClasses },
  { id: '9', name: 'Social Studies', classes: juniorClasses },
  { id: '10', name: 'Civic Education', classes: allSchoolClasses },
  { id: '11', name: 'Christian Religious Knowledge', classes: allSchoolClasses },
  { id: '12', name: 'Agricultural Science', classes: juniorClasses },
  { id: '13', name: 'Economics', classes: seniorClasses },
  { id: '14', name: 'Further Mathematics', classes: seniorClasses },
];


export const scores: Score[] = [
  // Student 1
  { studentId: '1', term: 'FIRST TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 17, ca2: 14, exam: 48, classAverage: 70, highestInClass: 95, lowestInClass: 40, positionInClass: 3 },
  { studentId: '1', term: 'FIRST TERM', subjectId: '2', subjectName: 'English Language', ca1: 19, ca2: 16, exam: 50, classAverage: 72, highestInClass: 93, lowestInClass: 42, positionInClass: 4 },
  { studentId: '1', term: 'SECOND TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 18, ca2: 15, exam: 52, classAverage: 72, highestInClass: 98, lowestInClass: 41, positionInClass: 2 },
  { studentId: '1', term: 'SECOND TERM', subjectId: '2', subjectName: 'English Language', ca1: 20, ca2: 17, exam: 53, classAverage: 75, highestInClass: 95, lowestInClass: 45, positionInClass: 3 },
  { studentId: '1', term: 'THIRD TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 19, ca2: 18, exam: 55, classAverage: 75, highestInClass: 99, lowestInClass: 48, positionInClass: 1 },
  { studentId: '1', term: 'THIRD TERM', subjectId: '2', subjectName: 'English Language', ca1: 18, ca2: 19, exam: 56, classAverage: 78, highestInClass: 97, lowestInClass: 50, positionInClass: 2 },
  
  // Student 2
  { studentId: '2', term: 'FIRST TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 15, ca2: 15, exam: 45, classAverage: 70, highestInClass: 95, lowestInClass: 40, positionInClass: 5 },
  { studentId: '2', term: 'FIRST TERM', subjectId: '2', subjectName: 'English Language', ca1: 16, ca2: 17, exam: 48, classAverage: 72, highestInClass: 93, lowestInClass: 42, positionInClass: 5 },
  { studentId: '2', term: 'SECOND TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 12, ca2: 14, exam: 40, classAverage: 72, highestInClass: 98, lowestInClass: 41, positionInClass: 7 },
  { studentId: '2', term: 'SECOND TERM', subjectId: '2', subjectName: 'English Language', ca1: 15, ca2: 16, exam: 49, classAverage: 75, highestInClass: 95, lowestInClass: 45, positionInClass: 4 },
  { studentId: '2', term: 'THIRD TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 14, ca2: 16, exam: 50, classAverage: 75, highestInClass: 99, lowestInClass: 48, positionInClass: 5 },
  { studentId: '2', term: 'THIRD TERM', subjectId: '2', subjectName: 'English Language', ca1: 17, ca2: 18, exam: 52, classAverage: 78, highestInClass: 97, lowestInClass: 50, positionInClass: 4 },

  // Student 3
  { studentId: '3', term: 'FIRST TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 18, ca2: 18, exam: 58, classAverage: 70, highestInClass: 95, lowestInClass: 40, positionInClass: 1 },
  { studentId: '3', term: 'FIRST TERM', subjectId: '2', subjectName: 'English Language', ca1: 13, ca2: 13, exam: 40, classAverage: 72, highestInClass: 93, lowestInClass: 42, positionInClass: 9 },
  { studentId: '3', term: 'SECOND TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 19, ca2: 18, exam: 60, classAverage: 72, highestInClass: 98, lowestInClass: 41, positionInClass: 1 },
  { studentId: '3', term: 'SECOND TERM', subjectId: '2', subjectName: 'English Language', ca1: 14, ca2: 13, exam: 42, classAverage: 75, highestInClass: 95, lowestInClass: 45, positionInClass: 8 },
  { studentId: '3', term: 'THIRD TERM', subjectId: '1', subjectName: 'Mathematics', ca1: 20, ca2: 19, exam: 62, classAverage: 75, highestInClass: 99, lowestInClass: 48, positionInClass: 1 },
  { studentId: '3', term: 'THIRD TERM', subjectId: '2', subjectName: 'English Language', ca1: 15, ca2: 15, exam: 45, classAverage: 78, highestInClass: 97, lowestInClass: 50, positionInClass: 7 },
  
  // Existing scores for other students (assuming SECOND TERM)
  { studentId: '1', term: 'SECOND TERM', subjectId: '3', subjectName: 'Physics', ca1: 14, ca2: 16, ca3: 15, exam: 28, classAverage: 68, highestInClass: 91, lowestInClass: 38, positionInClass: 5 },
  { studentId: '1', term: 'SECOND TERM', subjectId: '4', subjectName: 'Chemistry', ca1: 17, ca2: 18, ca3: 19, exam: 36, classAverage: 78, highestInClass: 99, lowestInClass: 50, positionInClass: 1 },
  { studentId: '1', term: 'SECOND TERM', subjectId: '5', subjectName: 'Biology', ca1: 16, ca2: 15, ca3: 14, exam: 30, classAverage: 70, highestInClass: 93, lowestInClass: 48, positionInClass: 4 },
  { studentId: '1', term: 'SECOND TERM', subjectId: '6', subjectName: 'History', ca1: 19, ca2: 19, ca3: 20, exam: 38, classAverage: 80, highestInClass: 96, lowestInClass: 55, positionInClass: 1 },
  { studentId: '2', term: 'SECOND TERM', subjectId: '3', subjectName: 'Physics', ca1: 18, ca2: 19, ca3: 17, exam: 33, classAverage: 68, highestInClass: 91, lowestInClass: 38, positionInClass: 2 },
  { studentId: '2', term: 'SECOND TERM', subjectId: '4', subjectName: 'Chemistry', ca1: 13, ca2: 11, ca3: 15, exam: 28, classAverage: 78, highestInClass: 99, lowestInClass: 50, positionInClass: 6 },
  { studentId: '2', term: 'SECOND TERM', subjectId: '5', subjectName: 'Biology', ca1: 19, ca2: 20, ca3: 18, exam: 37, classAverage: 70, highestInClass: 93, lowestInClass: 48, positionInClass: 1 },
  { studentId: '2', term: 'SECOND TERM', subjectId: '6', subjectName: 'History', ca1: 14, ca2: 15, ca3: 16, exam: 29, classAverage: 80, highestInClass: 96, lowestInClass: 55, positionInClass: 5 },
  { studentId: '3', term: 'SECOND TERM', subjectId: '3', subjectName: 'Physics', ca1: 16, ca2: 17, ca3: 18, exam: 31, classAverage: 68, highestInClass: 91, lowestInClass: 38, positionInClass: 3 },
  { studentId: '3', term: 'SECOND TERM', subjectId: '4', subjectName: 'Chemistry', ca1: 15, ca2: 14, ca3: 12, exam: 27, classAverage: 78, highestInClass: 99, lowestInClass: 50, positionInClass: 5 },
  { studentId: '3', term: 'SECOND TERM', subjectId: '5', subjectName: 'Biology', ca1: 12, ca2: 13, ca3: 14, exam: 26, classAverage: 70, highestInClass: 93, lowestInClass: 48, positionInClass: 7 },
  { studentId: '3', term: 'SECOND TERM', subjectId: '6', subjectName: 'History', ca1: 17, ca2: 18, ca3: 19, exam: 34, classAverage: 80, highestInClass: 96, lowestInClass: 55, positionInClass: 2 },
];

function generateRandomCode(length: number) {
    const characters = 'ABCDEFGHIJKLMNPQRSTUVWXYZ123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

// Generate a pool of unique codes, more than the number of students
const codeCount = students.length * 2;
const generatedCodes = new Set<string>();
while (generatedCodes.size < codeCount) {
    generatedCodes.add(generateRandomCode(6));
}

const testCodes = ['A1B2C3', 'D4E5F6', 'G7H8I9'];

export const resultCodes: string[] = [...testCodes, ...Array.from(generatedCodes)];
