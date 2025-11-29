import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  onSnapshot
} from 'firebase/firestore';
import { db } from './config';

// ========== COMPLAINTS ==========

// Crea nuovo complaint
export const createComplaint = async (complaintData) => {
  try {
    const docRef = await addDoc(collection(db, 'complaints'), {
      ...complaintData,
      timestamp: new Date().toISOString(),
      status: 'pending',
      adminReply: null
    });
    return docRef.id;
  } catch (error) {
    throw error;
  }
};

// Ottieni tutti i complaints di uno studente
export const getStudentComplaints = async (studentRegNo) => {
  try {
    const q = query(
      collection(db, 'complaints'),
      where('studentRegNo', '==', studentRegNo),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw error;
  }
};

// Ottieni tutti i complaints (Admin)
export const getAllComplaints = async () => {
  try {
    const q = query(
      collection(db, 'complaints'),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw error;
  }
};

// Real-time listener per tutti i complaints (Admin)
export const subscribeToAllComplaints = (callback) => {
  const q = query(
    collection(db, 'complaints'),
    orderBy('timestamp', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const complaints = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(complaints);
  });
};

// Real-time listener per complaints studente
export const subscribeToStudentComplaints = (studentRegNo, callback) => {
  const q = query(
    collection(db, 'complaints'),
    where('studentRegNo', '==', studentRegNo),
    orderBy('timestamp', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const complaints = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(complaints);
  });
};

// Aggiorna complaint (generico)
export const updateComplaint = async (complaintId, updateData) => {
  try {
    const complaintRef = doc(db, 'complaints', complaintId);
    await updateDoc(complaintRef, updateData);
  } catch (error) {
    throw error;
  }
};

// Aggiorna status complaint
export const updateComplaintStatus = async (complaintId, status, adminReply = null) => {
  try {
    const complaintRef = doc(db, 'complaints', complaintId);
    const updateData = { status };
    if (adminReply) {
      updateData.adminReply = adminReply;
      updateData.repliedAt = new Date().toISOString();
    }
    await updateDoc(complaintRef, updateData);
  } catch (error) {
    throw error;
  }
};

// Ottieni singolo complaint
export const getComplaint = async (complaintId) => {
  try {
    const docRef = doc(db, 'complaints', complaintId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    throw error;
  }
};

// ========== STUDENTS ==========

// Ottieni dati studente
export const getStudentData = async (uid) => {
  try {
    const docRef = doc(db, 'students', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    throw error;
  }
};

// ========== STATS ==========

// Ottieni statistiche complaints
export const getComplaintStats = async () => {
  try {
    const allComplaints = await getAllComplaints();
    return {
      total: allComplaints.length,
      pending: allComplaints.filter(c => c.status === 'pending').length,
      inReview: allComplaints.filter(c => c.status === 'inReview').length,
      resolved: allComplaints.filter(c => c.status === 'resolved').length
    };
  } catch (error) {
    throw error;
  }
};

