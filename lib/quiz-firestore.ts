import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  getDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { QuizQuestion } from "@/types";

const QUIZ_COLLECTION = "quiz_questions";

export async function getQuizQuestions(): Promise<QuizQuestion[]> {
  const quizzesRef = collection(db, QUIZ_COLLECTION);
  const q = query(quizzesRef, orderBy("createdAt", "desc"));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as QuizQuestion[];
}

export async function getQuizQuestionById(id: string): Promise<QuizQuestion | null> {
  const docRef = doc(db, QUIZ_COLLECTION, id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as QuizQuestion;
}

export async function addQuizQuestion(
  data: Omit<QuizQuestion, "id">
): Promise<string> {
  const quizzesRef = collection(db, QUIZ_COLLECTION);
  const docRef = await addDoc(quizzesRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateQuizQuestion(
  id: string,
  data: Partial<Omit<QuizQuestion, "id">>
): Promise<void> {
  const docRef = doc(db, QUIZ_COLLECTION, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteQuizQuestion(id: string): Promise<void> {
  const docRef = doc(db, QUIZ_COLLECTION, id);
  await deleteDoc(docRef);
}

export async function seedQuizQuestions(
  questions: Omit<QuizQuestion, "id">[]
): Promise<void> {
  const quizzesRef = collection(db, QUIZ_COLLECTION);
  
  for (const q of questions) {
    await addDoc(quizzesRef, {
      ...q,
      createdAt: serverTimestamp(),
    });
  }
}
