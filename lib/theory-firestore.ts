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
import type { TheoryModule } from "@/types";

const THEORY_COLLECTION = "theory_modules";

export async function getTheoryModules(): Promise<TheoryModule[]> {
  const theoryRef = collection(db, THEORY_COLLECTION);
  const q = query(theoryRef, orderBy("chapter", "asc"));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as TheoryModule[];
}

export async function getTheoryBySlug(slug: string): Promise<TheoryModule | null> {
  const theoryRef = collection(db, THEORY_COLLECTION);
  const q = query(theoryRef);
  
  const snapshot = await getDocs(q);
  const found = snapshot.docs.find((doc) => doc.data().slug === slug);
  
  if (!found) return null;
  return { id: found.id, ...found.data() } as TheoryModule;
}

export async function getTheoryById(id: string): Promise<TheoryModule | null> {
  const docRef = doc(db, THEORY_COLLECTION, id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as TheoryModule;
}

export async function addTheoryModule(
  data: Omit<TheoryModule, "id">
): Promise<string> {
  const theoryRef = collection(db, THEORY_COLLECTION);
  const docRef = await addDoc(theoryRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateTheoryModule(
  id: string,
  data: Partial<Omit<TheoryModule, "id">>
): Promise<void> {
  const docRef = doc(db, THEORY_COLLECTION, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTheoryModule(id: string): Promise<void> {
  const docRef = doc(db, THEORY_COLLECTION, id);
  await deleteDoc(docRef);
}
