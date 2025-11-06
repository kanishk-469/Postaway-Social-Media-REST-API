import jwt from "jsonwebtoken";

const jwtAuthentication = (req, res, next) => {
  ////1. Check whether Authorization header is Empty
  const token = req.headers["authorization"];

  ///for logout feature
  // if (tokenBlacklist.includes(token)) {
  //   return res
  //     .status(401)
  //     .json({ error: "Token is blacklisted. Please log in again." });
  // }

  //// 2. if no token available,  return the error
  if (!token) {
    return res.status(401).send("Unauthorized Access");
  }

  //3. Check if token is available, then verify the token
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);
    // console.log(payload);
    req.userId = payload.userId;
    req.email = payload.email;
    /////5. call the next middleware on the request and response pipline
    next();
  } catch (err) {
    ///4. return the error
    console.log(err);
    return res.status(401).send("Unauthorized Access..!");
  }
};

export default jwtAuthentication;
