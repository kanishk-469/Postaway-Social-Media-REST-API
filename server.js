////Entry point || Application Level File
/*To use import rather than require() of commonJS , we have 2 ways, 1. add "type":"module" to
package.json file or 2. change the file name to server.mjs*/
import express from "express";
import swagger from "swagger-ui-express";
import fs from "fs";

import { configDotenv } from "dotenv";

import { postRouter } from "./src/features/post/post.route.js";
import ApplicationError from "./src/errorHandling/applicationError.js";
import { userRouter } from "./src/features/user/user.route.js";
import commentRouter from "./src/features/comment/comment.route.js";
import likeRouter from "./src/features/like/like.route.js";
import loggerMiddleware, {
  logger,
} from "./src/middleware/logger.middleware.js";
// import apiDocs from "./swagger.json"; // this is not a JS module, so we can't do it like this
// import apiDocs from "./swagger.json" assert { type: "json" }; this will also not work

configDotenv();
const PORT = process.env.PORT;

////Create server without writing http.createServer() method, takes care by express() framework
const app = express();

/* CORS Policy Configure,there are 2 approaches to configure CORS Policy */
/*APPROACH 1 , Using cors nodejs library/module*/
// import cors from "cors";

/* call cors() method using middleware, allow all origin , headers, methods and 
also i can configure seperately 
{
origin: 'http://example.com',
optionsSuccessStatus: 200 
>> some legacy browsers (IE11, various SmartTVs) choke on 20}
*/

// app.use(cors());

/*APPROACH 2 ,CORS Policy Configure, using middleware without cors nodejs library/module, 
 Here we can decide individual access to different request headers */
app.use((req, res, next) => {
  req.header("Access-Control-Allow-Origin", "*"); //give access for all client
  // req.header("Access-Control-Allow-Origin", "http://localhost:5500"); // grant access to only this client or link

  req.header("Access-Control-Allow-Headers", "*"); // allow all type of headers
  // req.header("Access-Control-Allow-Headers", "Content-Type,Authorization");

  req.header("Access-Control-Allow-Methods", "*"); //allow all types of methods like GET,POST,PUT,DELETE etc.

  /*
  Preflight request is a verification request, can server respond to this ?, 
  if server doesn't respond ok to preflight request then client will 
  not send actual request, method is "OPTIONS"
  */
  if (req.method == "OPTIONS") {
    res.sendStatus(200);
  }
  next();
});

/*Also create API Documentation*/
/*Using swagger(OpenAPI Specification Standard) tool which help us to document our APIs 
for API's clients/consumers , so that they can understand how to use API to get result*/
/*use npm i swagger-ui-express also refer:- https://swagger.io/docs/, 
version 2.0 >> https://swagger.io/docs/specification/v2_0/basic-structure/ 
version 3.0 >> https://swagger.io/docs/specification/v3_0/basic-structure/
this swagger-ui-express generate a UI, based on swagger.json file */
//importing of swagger.json file wouldn't work , so we use fs nodejs module to read json file

// const apiDocs = JSON.parse(fs.readFileSync("./swagger.json", "utf-8"));
const apiDocs = JSON.parse(fs.readFileSync("./swaggerVersion3.json", "utf-8"));
console.log(typeof apiDocs); // "object"
app.use("/api-docs", swagger.serve, swagger.setup(apiDocs));

/* In-built, server should parse post data into JSON Format,specially handle post request 
   with json data at req.body*/
/*apply this as Application Level middleware*/
app.use(express.json());
/*app.use(bodyParser.json()); // external module, work same as express.json() in-built module*/
app.use(
  express.urlencoded({ extended: true })
); /*means you're telling your Express server to parse incoming requests with URL-encoded 
   payloads (like from HTML forms), and make the data available on req.body.*/

/*Logging all request which is coming from client in log.txt file using logger.middleware.js file*/
app.use(loggerMiddleware);

/*post related middleware and routes*/
app.use("/api/posts", postRouter);

/*users related middleware and routes*/
app.use("/api/users", userRouter);

/*comments related middleware and routes*/
app.use("/api/comments", commentRouter);

/*likes related middleware and routes*/
app.use("/api/likes", likeRouter);

/*For testing*/
app.get("/", (req, res) => {
  res.status(200).json({
    caption: "Great!! Server is Created successfully..!!",
    message: "Welcome to the NodeJS Express Server and Social Media API ",
  });
});

/*How do we create a error handler at application level?? , 
for this, express has special middleware which is slightly different from other middleware, 
shown below:-*/
/*Handle all errors either from controller or model or anywhere, at Application Level/Entry 
point. Error Handler Middleware, should be at Last position*/
///If errors are not handled anywhere in the code based, those errors are handled at this middleware
app.use((err, req, res, next) => {
  console.log(err);

  /*NOTE:- This is for user-defined errors, if the errors are not handled using try{}catch(){} in-
  side controller or model or route files.*/
  //Now we need to check, instanceof is a keyword in JS, which tells us instance of this type
  //This to intercept user defined error
  if (err instanceof ApplicationError) {
    return res.status(err.code).send(err.message);
  }

  //Also I can log those errors and store in logs or log file
  //Server Error
  // Doing this we are not sending the internals, and stack trace of the application to the client side
  /// i can log the Internal Server error issues here
  logger.info(err);
  return res.status(500).send("Something went Wrong!! Please try again later!");
});

/* Middleware to handle request, when request url doesn't exist, 
Last position where non of the above path matches, we need to send response, "Resource not found"
Basically "API Not Found"
Middleware to handle 404 requests.(path mismatched), .use() will handle all different request methods
*/
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Invalid path ${req.originalUrl}`,
    message: `API Route Not Found!!, Please check our "API Documentation" for more information at URL:localhost:${PORT}/api-docs`,
  });
});

///Creating listerner port by computer, where request from client can be listen
app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log(`Server is listening at Port number:${PORT}`);
  }
});
