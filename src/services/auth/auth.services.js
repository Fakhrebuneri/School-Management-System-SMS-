import { collection, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseconfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { saveUserProfile, getUserProfileById } from "../users/user.services";

export const fetchUserByEmailAndPassword = async (email, password) => {
  try {
    const userRef = collection(db, "users");
    const userQuery = query(
      userRef,
      where("email", "==", email),
      where("password", "==", password)
    );
    const userSnapshot = await getDocs(userQuery);

    if (!userSnapshot.empty) {
      return {
        status: 200,
        data: userSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })),
      };
    } else {
      return {
        status: 200,
        data: [],
      };
    }
  } catch (error) {
    throw new Error("Failed to fetch user");
  }
};

/**
 * Create a Firebase Auth user and store extra details in Firestore
 */
export async function createUserWithProfile(userData) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      userData.email,
      userData.password
    );
    const profile = {
      name: userData.name,
      email: userData.email,
      role: userData.role,
      subRole: userData.subRole || null,
      regNumber: userData.regNumber || null,
      status: "created",
      createdAt: new Date(),
    };
    if (userData.role === "student") {
      profile.class = userData.class || null;
    }
    await saveUserProfile(userCredential.user.uid, profile);

    return userCredential.user;
  } catch (error) {
    console.error("Error creating user with profile:", error);
    throw error;
  }
}

/**
 * Login with Firebase Auth and fetch user profile
 */
export async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const uid = userCredential.user.uid;
    const profile = await getUserProfileById(uid);
    return { uid, profile };
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}
