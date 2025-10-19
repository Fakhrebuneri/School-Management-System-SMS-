import { addDoc, collection, doc, getDoc, getDocs, query, setDoc, where } from "firebase/firestore";
import { db } from "../firebase/firebaseconfig";

export const userDataUpdate = async (value, userId) => {
  try {
    console.log("Updating data for user with ID:", userId);
    const userDocRef = doc(db, "users", userId);
    await setDoc(userDocRef, value, { merge: true });

    console.log("Profile updated in Firestore successfully");
  } catch (error) {
    console.error("Error while updating the data:", error);
  }
};

export const addStudentOrAdmin = async (user) => {
  try {
    const collectionRef = collection(db, "users");
    const emailQuery = query(collectionRef, where("email", "==", user.email));
    const querySnapshot = await getDocs(emailQuery);

    if (!querySnapshot.empty) {
      throw new Error(
        "This email is already in use. Please use a different email."
      );
    }

    const newUser = {
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
    };

    if (user.role === "student") {
      newUser.class = user.class || "";
      newUser.regNumber = user.regNumber || "";
    }
    if (user.role === "staff") {
      newUser.subRole = user.subRole || "";
    }

    await addDoc(collectionRef, newUser);

    console.log("Document written successfully:", user.name);
  } catch (error) {
    console.error("Error adding user:", error);
    throw error;
  }
};

export const fetchUser = async () => {
  try {
    const userRef =collection(db, "users");
    const q = query(userRef, where("role", "in", ["student", "staff"]));
    const querySnapshot = await getDocs(q);

    const userData = querySnapshot.docs?.map((doc) => {
      const data = doc?.data();
      const { password, ...rest } = data;
      return {
        id: doc.id,
        ...rest,
      };
    });
    return userData;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw new Error("Failed to fetch users");
  }
};



export async function saveUserProfile(uid, profileData) {
  try {
    await setDoc(doc(db, "users", uid), profileData);
    console.log("User profile saved");
  } catch (error) {
    console.error("Error saving user profile:", error);
    throw error;
  }
}

/**
 * Get user profile by UID
 */
export async function getUserProfileById(uid) {
  try {
    const docSnap = await getDoc(doc(db, "users", uid));
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      throw new Error("User profile not found");
    }
  } catch (error) {
    console.error("Error fetching user profile:", error);
    throw error;
  }
}
