import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';

// Converte Registration Number in formato email per Firebase Auth
export const regNoToEmail = (regNo) => {
  return `${regNo}@university.com`;
};

// Login Studente (usa Reg No + Password)
export const loginStudent = async (regNo, password) => {
  try {
    const email = regNoToEmail(regNo);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // Verifica che sia uno studente (non admin)
    const userDoc = await getDoc(doc(db, 'students', userCredential.user.uid));
    if (!userDoc.exists()) {
      await signOut(auth);
      throw new Error('Invalid credentials');
    }
    
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

// Login Admin
export const loginAdmin = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // Verifica che sia un admin
    const userDoc = await getDoc(doc(db, 'admins', userCredential.user.uid));
    if (!userDoc.exists()) {
      await signOut(auth);
      throw new Error('Access denied. Only authorized admins.');
    }
    
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

// Register Student (can be called by admin)
export const registerStudent = async (regNo, password, name, department, semester) => {
  try {
    const email = regNoToEmail(regNo);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Save student data in Firestore
    await setDoc(doc(db, 'students', userCredential.user.uid), {
      regNo: regNo.toUpperCase(),
      name,
      department,
      semester,
      createdAt: new Date().toISOString()
    });
    
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

// Register Admin (for signup)
export const registerAdmin = async (email, password, name) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Save admin data in Firestore
    await setDoc(doc(db, 'admins', userCredential.user.uid), {
      email,
      name,
      createdAt: new Date().toISOString()
    });
    
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

// Logout
export const logout = async () => {
  await signOut(auth);
};

// Observer per stato autenticazione
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// Ottieni dati utente corrente
export const getCurrentUser = () => {
  return auth.currentUser;
};

