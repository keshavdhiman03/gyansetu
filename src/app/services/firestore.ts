import { Injectable } from '@angular/core';
import { Firestore, collection, doc, setDoc, getDoc, updateDoc, query, where, getDocs, DocumentData } from '@angular/fire/firestore';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: 'student' | 'teacher';
  createdAt: Date;
  profile?: any;
}

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {
  constructor(private firestore: Firestore) {}

  // Create user profile in Firestore
  async createUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
    const userRef = doc(this.firestore, `users/${uid}`);
    await setDoc(userRef, {
      uid,
      createdAt: new Date(),
      ...data
    });
  }

  // Get user profile by UID
  async getUserProfile(uid: string): Promise<UserProfile | null> {
    const userRef = doc(this.firestore, `users/${uid}`);
    const snapshot = await getDoc(userRef);
    return snapshot.exists() ? snapshot.data() as UserProfile : null;
  }

  // Update user profile
  async updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
    const userRef = doc(this.firestore, `users/${uid}`);
    await updateDoc(userRef, data as any);
  }

  // Query users by role (e.g., all teachers)
  async getUsersByRole(role: 'student' | 'teacher'): Promise<UserProfile[]> {
    const usersRef = collection(this.firestore, 'users');
    const q = query(usersRef, where('role', '==', role));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as UserProfile);
  }

  // Create a session booking
  async createSession(sessionData: any): Promise<string> {
    const sessionsRef = collection(this.firestore, 'sessions');
    const newSessionRef = doc(sessionsRef);
    await setDoc(newSessionRef, {
      ...sessionData,
      createdAt: new Date(),
      status: 'pending'
    });
    return newSessionRef.id;
  }

  // Get user's sessions
  async getUserSessions(userId: string, role: 'student' | 'teacher'): Promise<any[]> {
    const sessionsRef = collection(this.firestore, 'sessions');
    const field = role === 'student' ? 'studentId' : 'teacherId';
    const q = query(sessionsRef, where(field, '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
}
