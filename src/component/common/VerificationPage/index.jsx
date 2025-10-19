import React, { useEffect } from "react";
import "./index.css";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import image from '../../../assest/5156366-removebg-preview.png'
import { db } from "../../../services/firebase/firebaseconfig";
function VerifyEmail() {
  const navigate = useNavigate();

  useEffect(() => {
    const pathParts = window.location.pathname.split("/");
    const getEmail = pathParts[pathParts.length - 1];
    console.log("email", getEmail);
    if (!getEmail) {
      console.log("no url are found");
      return;
    }
    const userRef = collection(db, "users");
    const userQuery = query(userRef, where("email", "==", getEmail));
    const checkEmailExsit = async () => {
      const userSnapshot = await getDocs(userQuery);

      if (!userSnapshot.empty) {
        setTimeout(() => {
          navigate("/");
        }, 10000);
      } else {
        console.log("user are not found in db");
      }
    };

    checkEmailExsit();
  }, [navigate]);

  return (
    <div className="verify-page-main-container">
      <div className="verify-page-image-container">
        <img className="verify-page-image" src={image} alt="img" />
      </div>
      <span  className="verify-page-text-container">Just Wait Varify Your Email ...</span>
    </div>
  );
}

export default VerifyEmail;
