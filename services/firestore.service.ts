import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  serverTimestamp,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { AnalysisResult, ReflectionNote } from "@/types";

const ANALYSIS_COLLECTION = "analyses";
const REFLECTION_COLLECTION = "reflections";

export async function saveAnalysis(
  userId: string,
  data: Omit<AnalysisResult, "id" | "userId" | "createdAt">,
) {
  const ref = await addDoc(collection(db, ANALYSIS_COLLECTION), {
    ...data,
    userId,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}
export async function listUserAnalyses(userId: string, max = 50): Promise<AnalysisResult[]> {
  const q = query(
    collection(db, ANALYSIS_COLLECTION),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(max),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const raw = d.data() as Omit<AnalysisResult, "id" | "createdAt"> & {
      createdAt?: Timestamp | number;
    };
    const createdAt =
      raw.createdAt instanceof Timestamp ? raw.createdAt.toMillis() : Date.now();
    return { ...raw, id: d.id, createdAt };
  });
}

export async function deleteAnalysis(id: string) {
  await deleteDoc(doc(db, ANALYSIS_COLLECTION, id));
}

export async function saveReflection(
  userId: string,
  data: Omit<ReflectionNote, "id" | "userId" | "createdAt">,
) {
  const ref = await addDoc(collection(db, REFLECTION_COLLECTION), {
    ...data,
    userId,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function listReflections(userId: string): Promise<ReflectionNote[]> {
  const q = query(
    collection(db, REFLECTION_COLLECTION),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(50),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const raw = d.data() as Omit<ReflectionNote, "id" | "createdAt"> & {
      createdAt?: Timestamp | number;
    };
    const createdAt =
      raw.createdAt instanceof Timestamp ? raw.createdAt.toMillis() : Date.now();
    return { ...raw, id: d.id, createdAt };
  });
}

export async function deleteReflection(id: string) {
  await deleteDoc(doc(db, REFLECTION_COLLECTION, id));
}
