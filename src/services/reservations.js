import { db } from '@/firebase/config.js'
import {
  doc,
  setDoc,
  getDoc,
  updateDoc
} from 'firebase/firestore';

// create or update a user profile
export const saveReservation = async (reservationData) => {
  try {
    const docRef = doc(db,"reservations", userId);
    await setDoc(docRef, profileData);
    return {ok: true};
  } catch (error) {
    return {ok: false, error: error.message};
  }
}

