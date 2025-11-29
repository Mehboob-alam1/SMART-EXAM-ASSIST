import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from './config';

// Upload screenshot
export const uploadScreenshot = async (file, complaintId) => {
  try {
    const storageRef = ref(storage, `complaints/${complaintId}/screenshot_${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  } catch (error) {
    throw error;
  }
};

// Upload voice note
export const uploadVoiceNote = async (file, complaintId) => {
  try {
    const storageRef = ref(storage, `complaints/${complaintId}/voice_${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  } catch (error) {
    throw error;
  }
};

