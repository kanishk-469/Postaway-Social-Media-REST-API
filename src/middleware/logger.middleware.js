/*Log all the request details which is coming from client side except login & register request
  Using winston library/package/module for extracting request details and store it on server or 
  on database 
  Also i can use for analyzing if any error happens 
  Log every request so that we can know what user is sending with data to the server.
  Also log errors , so that it is easy to analyze errors.
  We have to log our req data /req.body and store into files using fs nodejs native module 
*/

/////APPROACH 1 of storing Logs on server file system, using fs.promises modules
/*Logging req.body, using fs.promises native module of Nodejs, without using winston 3rd party
 library*/
// import ApplicationError from "../errorHandling/applicationError.js";
// import fs from "fs";

// const fsPromise = fs.promises;
/*promises are object which allow us to create and write
data into files asynchronously, without using callbacks.*/

// async function log(logData) {
//   try {
//     // fsPromise.writeFile("log.txt", logData); // this will overrite the existing data
//     fsPromise.appendFile("log.txt", logData); // this will append new data with existing data
//   } catch (err) {
//     console.log(err);
//     throw new ApplicationError(
//       "Something went wrong inside Logger Middleware..!",
//       500
//     );
//   }
// }

// const loggerMiddleware = async (req, res, next) => {
//   if (!req.url.includes("login") && !req.url.includes("register")) {
//     const logData = `\n ${new Date().toString()}--${req.url}--${JSON.stringify(
//       req.body
//     )}`;
//     await log(logData);
//   }
//   next();
// };
// export default loggerMiddleware;

////APPROACH 2 of storing Logs on server file system, using winston 3rd party library
/*Logging req.body,using winston 3rd party library*/
/* refer:- https://www.npmjs.com/package/winston   , npm i winston
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  verbose: 4,
  debug: 5,
  silly: 6
};

logger.info(logData) ; meaning it will consider info, warn as well as error.
*/
import winston from "winston"; // also refer winston doc

export const logger = winston.createLogger({
  level: "info",
  format: winston.format.json(),
  defaultMeta: { service: "request-service" },
  transports: [new winston.transports.File({ filename: "logs.txt" })],
});

///Main loggerMiddleware function
const loggerMiddleware = (req, res, next) => {
  if (!req.url.includes("login") && !req.url.includes("register")) {
    const logData = `\n ${new Date().toString()}--${req.url}--${JSON.stringify(
      req.body
    )}`;
    ///wiston logger function use
    logger.info(logData);
  }
  next();
};

export default loggerMiddleware;
