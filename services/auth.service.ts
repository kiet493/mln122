import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import type { UserProfile } from "@/types";

const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle(): Promise<UserProfile> {
  const cred = await signInWithPopup(auth, googleProvider);
  return toProfile(cred.user);
}

export async function signInEmail(email: string, password: string): Promise<UserProfile> {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return toProfile(cred.user);
}

export async function signUpEmail(
  email: string,
  password: string,
  displayName: string,
): Promise<UserProfile> {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  return toProfile(cred.user);
}

export async function signOutCurrent() {
  await signOut(auth);
}

export function watchAuth(callback: (profile: UserProfile | null) => void) {
  return onAuthStateChanged(auth, (u) => callback(u ? toProfile(u) : null));
}

function toProfile(user: User): UserProfile {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  };
}
