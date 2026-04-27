import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Student, Subject, Score } from './types';

// ── STUDENTS ──────────────────────────────────

export async function getStudents(): Promise<Student[]> {
  const snap = await getDocs(query(collection(db, 'students'), orderBy('name')));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Student));
}

export async function getStudent(id: string): Promise<Student | null> {
  const snap = await getDoc(doc(db, 'students', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Student;
}

export async function getStudentByAdmissionNo(admissionNo: string): Promise<Student | null> {
  const q = query(
    collection(db, 'students'),
    where('admissionNo', '==', admissionNo.toUpperCase())
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() } as Student;
}

export async function addStudent(data: Omit<Student, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, 'students'), {
    ...data,
    admissionNo: data.admissionNo.toUpperCase(),
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateStudent(id: string, data: Partial<Omit<Student, 'id'>>): Promise<void> {
  await updateDoc(doc(db, 'students', id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteStudent(id: string): Promise<void> {
  const scoreSnap = await getDocs(query(collection(db, 'scores'), where('studentId', '==', id)));
  const batch = writeBatch(db);
  scoreSnap.docs.forEach((d) => batch.delete(d.ref));
  batch.delete(doc(db, 'students', id));
  await batch.commit();
}

// ── SUBJECTS ──────────────────────────────────

export async function getSubjects(): Promise<Subject[]> {
  const snap = await getDocs(query(collection(db, 'subjects'), orderBy('name')));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Subject));
}

export async function addSubject(data: Omit<Subject, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, 'subjects'), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateSubject(id: string, data: Partial<Omit<Subject, 'id'>>): Promise<void> {
  await updateDoc(doc(db, 'subjects', id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteSubject(id: string): Promise<void> {
  await deleteDoc(doc(db, 'subjects', id));
}

// ── SCORES ────────────────────────────────────

export async function getScoresForStudent(studentId: string): Promise<Score[]> {
  const q = query(collection(db, 'scores'), where('studentId', '==', studentId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as Score);
}

export async function getScoresForStudentAndTerm(
  studentId: string,
  term: Score['term']
): Promise<Score[]> {
  const q = query(
    collection(db, 'scores'),
    where('studentId', '==', studentId),
    where('term', '==', term)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as Score);
}

export async function saveScore(score: Score): Promise<void> {
  const scoreId = `${score.studentId}_${score.subjectId}_${score.term.replace(/ /g, '_')}`;
  await setDoc(doc(db, 'scores', scoreId), {
    ...score,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteScore(
  studentId: string,
  subjectId: string,
  term: Score['term']
): Promise<void> {
  const scoreId = `${studentId}_${subjectId}_${term.replace(/ /g, '_')}`;
  await deleteDoc(doc(db, 'scores', scoreId));
}

export async function getStudentsWithScores(): Promise<string[]> {
  const snap = await getDocs(collection(db, 'scores'));
  const ids = new Set(snap.docs.map((d) => (d.data() as Score).studentId));
  return Array.from(ids);
}

// ── RESULT CODES ──────────────────────────────

export interface ResultCode {
  code: string;
  claimedByStudentId: string | null;
  claimedAt: unknown;
}

export async function getResultCode(code: string): Promise<ResultCode | null> {
  const snap = await getDoc(doc(db, 'resultCodes', code.toUpperCase()));
  if (!snap.exists()) return null;
  return snap.data() as ResultCode;
}

export async function claimResultCode(code: string, studentId: string): Promise<void> {
  await updateDoc(doc(db, 'resultCodes', code.toUpperCase()), {
    claimedByStudentId: studentId,
    claimedAt: serverTimestamp(),
  });
}

export async function hasStudentClaimedCode(studentId: string): Promise<string | null> {
  const q = query(
    collection(db, 'resultCodes'),
    where('claimedByStudentId', '==', studentId)
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return snap.docs[0].id;
}

export async function generateResultCodes(count: number): Promise<string[]> {
  const chars = 'ABCDEFGHIJKLMNPQRSTUVWXYZ123456789';
  const generate = () =>
    Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');

  const batch = writeBatch(db);
  const codes: string[] = [];

  for (let i = 0; i < count; i++) {
    let code = generate();
    while (codes.includes(code)) code = generate();
    codes.push(code);
    batch.set(doc(db, 'resultCodes', code), {
      code,
      claimedByStudentId: null,
      claimedAt: null,
      createdAt: serverTimestamp(),
    });
  }

  await batch.commit();
  return codes;
}
