import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/firebaseconfig";

//  fetch all Students

export const fetchStudents = async () => {
  try {
    const studentsRef = collection(db, "users");
    const q = query(studentsRef, where("role", "==", "student"));
    const querySnapshot = await getDocs(q);
    const studentsData = querySnapshot.docs.map((doc) => {
      const data = doc?.data();
      const { password, ...rest } = data;
      return {
        id: doc.id,
        ...rest,
      };
    });
    console.log("student data", studentsData);
    return studentsData;
  } catch (error) {
    console.error("Error fetching students:", error);
    throw new Error("Failed to fetch students");
  }
};

// fetch Students by class

export const fetchStudentsByClass = async () => {
  try {
    const studentsRef = collection(db, "users");
    const q = query(studentsRef, where("role", "==", "student"));
    const querySnapshot = await getDocs(q);

    // Group students by class
    const classData = {};
    querySnapshot.forEach((doc) => {
      const student = doc.data();
      const className = student.class || "Unknown"; // Default to "Unknown" if no class

      if (!classData[className]) {
        classData[className] = { className, totalStudents: 0 };
      }

      classData[className].totalStudents += 1;
    });

    return Object.values(classData); // Convert object to array
  } catch (error) {
    console.error("Error fetching students:", error);
    throw new Error("Failed to fetch students");
  }
};

//  get student by name and id

export const getAllStudent = async () => {
  try {
    const studentRef = collection(db, "users");
    const q = query(studentRef, where("role", "==", "student"));
    const querySnapshot = await getDocs(q);
    console.log("query snapshot",querySnapshot)
    const student = querySnapshot?.docs?.map((doc) => {
      const data = doc?.data();
      return {
        id: doc?.id,
        name: data?.name,
      };
    });
    return student;
  } catch (error) {
    console.error(error);
  }
};
