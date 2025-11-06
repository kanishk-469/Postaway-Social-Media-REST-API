import ApplicationError from "../../errorHandling/applicationError.js";

export default class UserModel {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  /*To get all the registered user from users array */
  static GetAllUser() {
    return users;
  }

  /* register new user inside users array*/
  register(name, email, hashedPassword) {
    try {
      console.log(name, email, hashedPassword);

      const newUser = new UserModel(
        users.length + 1,
        name,
        email,
        hashedPassword
      );
      users.push(newUser);
      return newUser;
    } catch (err) {
      throw err; // sending/throwing err to my controller catch block
      // console.log(err);
      // throw new ApplicationError("Error registering user", 500);
    }
  }

  login(email) {
    try {
      const user = users.find((user) => user.email == email);

      if (!user) {
        throw new ApplicationError("Invalid Email..!", 400);
      }
      return user || null;
    } catch (err) {
      // console.log(err);
      // // throw new ApplicationError("Error finding user by email", 500);
      throw err;
    }
  }
}

////default users arrays
export const users = [
  new UserModel(1, "Aakansha Sharma", "akku@gand.com", "gandu@123"),
  new UserModel(2, "Kanishka Sharma", "kannu@gand.com", "gandu@1234"),
  new UserModel(3, "Priyanka Tripathi", "bhakloli@gmail.com", "subham@123"),
];
