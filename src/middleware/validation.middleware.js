// import { body, validationResult } from "express-validator";

// const validateRequest = async (req, res, next) => {
//   // 1. Setup rules for validation.
//   const rules = [
//     body("name").notEmpty().withMessage("Name is required"),
//     body("price")
//       .isFloat({ gt: 0 })
//       .withMessage("Price should be a positive value"),
//     body("imageUrl").custom((value, { req }) => {
//       if (!req.file) {
//         throw new Error("Image is required");
//       }
//       return true;
//     }),
//   ];

//   // 2. run those rules.
//   await Promise.all(rules.map((rule) => rule.run(req)));

//   // 3. check if there are any errors after running the rules.
//   var validationErrors = validationResult(req);

//   // 4. if errros, return the error message
//   if (!validationErrors.isEmpty()) {
//     return res.render("new-product", {
//       errorMessage: validationErrors.array()[0].msg,
//     });
//   }
//   next();
// };
// export default validateRequest;

/*
npm i express-validator, a module which helps
put validation on form data like name, email , password ,
image(with custom() method ) , number etc.. 
use as middleware
*/
import { body, validationResult } from "express-validator";

//Default value type="register" has passed as parameter
////Note:- Also handle sql injection / malicious activity
export const validateUser = (type = "register") => {
  let validations = [];

  // Common for both register and login
  validations.push(
    body("email").isEmail().withMessage("A valid email is required"),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long")
  );

  if (type === "register") {
    validations.push(
      body("name")
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 2 })
        .withMessage("Name must be at least 2 characters")
    );
  }

  // Return middleware
  return [
    ...validations,
    (req, res, next) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        ///status code 422 means:-  HTTP 422 Unprocessable Entity
        return res.status(422).json({ errors: errors.array() });
      }
      next();
    },
  ];
};
