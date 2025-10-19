

// export const uploadImageFromBrowser = async (file) => {
//   const formData = new FormData();
//   formData.append("file", file);
//   formData.append("upload_preset", process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET);

//   const res = await fetch(
//     `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_NAME}/image/upload`,
//     { method: "POST", body: formData }
//   );

//   const data = await res.json();
//   console.log("response img url data",data)
//   return data.secure_url;
// };


// src/services/cloudinaryUpload.js
// export const uploadImageToCloudinary = async (file) => {
//   const data = new FormData();
//   data.append("file", file);
//   data.append("upload_preset", "user_images"); // your preset name
//   data.append("cloud_name", "dt2hbqtde"); // your cloud name
//   console.log("hellow")
//   try {
//     const res = await fetch(
//       "https://api.cloudinary.com/v1_1/dt2hbqtde/image/upload",
//       {
//         method: "POST",
//         body: data,
//       }
//     );
//    console.log("res url in api",res)
//     const json = await res.json();

//     if (json.secure_url) {
//       console.log("Cloudinary URL:", json.secure_url);
//       return json.secure_url;
//     } else {
//       console.error("Cloudinary error:", json);
//       return "";
//     }
//   } catch (err) {
//     console.error("Upload failed:", err);
//     return "";
//   }
// };

// src/utils/cloudinaryUpload.js


/**
 * Uploads a file to Cloudinary and returns the secure URL.
 * @param {File} file - Raw browser File object.
 * @returns {Promise<string|null>} - Uploaded file URL or null on failure.
 */
export const uploadImageToCloudinary = async (file) => {
  if (!(file instanceof File)) {
    console.error("uploadImageToCloudinary: invalid file object", file);
    return null;
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "user_images");

  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/dt2hbqtde/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    if (res.ok && data.secure_url) {
      return data.secure_url;
    } else {
      console.error("Cloudinary upload error:", data);
      return null;
    }
  } catch (err) {
    console.error("Upload failed:", err);
    return null;
  }
};
