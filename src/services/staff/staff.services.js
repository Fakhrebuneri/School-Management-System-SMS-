import {  collection, getDocs, query,  where } from "firebase/firestore";
import { db } from "../firebase/firebaseconfig";

export const fetchTeacher = async () => {
  try {
    const teacherRef = collection(db, "users");
    const q = query(teacherRef, where("subRole", "==", "teacher"));
    const querySnapshot = await getDocs(q);
    const teacherData = querySnapshot.docs.map((doc) => {
      const data = doc?.data();
      return {
        id: doc.id,
        name: data?.name,
        email: data?.email,
        address: data?.address,
        contact: data?.contact,
      };
    });
    return teacherData;
  } catch (error) {
    console.error("Error fetching teachers:", error);
    throw new Error("Failed to fetch teachers");
  }
};
//  fetch all staff

export const fetchAllStaff = async () => {
  try {
    const staffRef = collection(db, "users");
    const q = query(staffRef, where("role", "==", "staff"));
    const querySnapshot = await getDocs(q);
    const staffData = querySnapshot.docs.map((doc) => {
      const data = doc?.data()
      const {password, ...rest} = data
      return {
        id: doc.id,
        ...rest,
      };
    });
    return staffData;
  } catch (error) {
    console.error("Error fetching staff:", error);
    throw new Error("Failed to fetch staff");
  }
};


// get all staff by name and id 

// export const fetchAllStaffCount = async ()=>