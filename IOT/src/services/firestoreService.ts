import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../../FirebaseConfig';
import { Resume } from '../types/resume';

export const firestoreService = {
  // Criar currículo
  async createResume(userId: string, resumeData: Omit<Resume, 'id'>) {
    const resumesRef = collection(db, 'resumes');
    const docRef = await addDoc(resumesRef, {
      ...resumeData,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  },

  // Buscar todos os currículos do usuário
  async getUserResumes(userId: string): Promise<Resume[]> {
    const resumesRef = collection(db, 'resumes');
    const q = query(resumesRef, where('userId', '==', userId));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Resume));
  },

  // Buscar um currículo específico
  async getResume(resumeId: string): Promise<Resume | null> {
    const resumeRef = doc(db, 'resumes', resumeId);
    const snapshot = await getDoc(resumeRef);
    
    if (!snapshot.exists()) {
      return null;
    }
    
    return {
      id: snapshot.id,
      ...snapshot.data(),
    } as Resume;
  },

  // Atualizar currículo
  async updateResume(resumeId: string, data: Partial<Resume>) {
    const resumeRef = doc(db, 'resumes', resumeId);
    await updateDoc(resumeRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  },

  // Deletar currículo
  async deleteResume(resumeId: string) {
    const resumeRef = doc(db, 'resumes', resumeId);
    await deleteDoc(resumeRef);
  },

  // Salvar perfil do usuário
  async saveUserProfile(userId: string, data: { name: string; email: string }) {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  },

  // Criar perfil do usuário (no registro)
  async createUserProfile(userId: string, data: { name: string; email: string }) {
    const userRef = doc(db, 'users', userId);
    await addDoc(collection(db, 'users'), {
      ...data,
      userId,
      createdAt: serverTimestamp(),
    });
  },

  // Salvar análise de IA
  async saveAnalysis(userId: string, analysisData: any) {
    const analysesRef = collection(db, 'analyses');
    const docRef = await addDoc(analysesRef, {
      ...analysisData,
      userId,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  },

  // Buscar análises do usuário
  async getUserAnalyses(userId: string) {
    const analysesRef = collection(db, 'analyses');
    const q = query(analysesRef, where('userId', '==', userId));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
  },
};
