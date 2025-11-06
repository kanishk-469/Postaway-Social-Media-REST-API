/* multer module/library is used as middleware to help parse the file upload request 
coming from client.
npm i multer to install, to handle multipart/form-data form element
*/

import multer from "multer";
import path from "path";

//step 1. configure storage with filename and location
const configStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // cb(null, path.join(__dirname, "../upload"));
    cb(null, "./uploads/"); //Take reference from server.js file
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const unique =
      new Date().toISOString() +
      "-" +
      Math.round(Math.random() * 1e9); /*.toISOString() gives millisecond also*/
    cb(null, `blog-${unique}${safeName}`);
  },
});

//step 2. Provide configStorage to multer() method
const fileUpload = multer({ storage: configStorage });

export default fileUpload;
