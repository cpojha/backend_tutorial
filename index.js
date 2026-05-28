// create a express server

import express from "express";
import userRoutes from './src/routes/user.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import errorHandler from './src/middleware/error.middleware.js';

// import cors

import cors from 'cors';
//import limiter from './middleware/ratelimit.js';

const app = express();

// parse json request body
app.use(express.json());

// use cors with configuration
app.use(cors({
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));

// what are headers in cors
// headers are used to specify the type of data that is being sent or received in a request or response. In cors, headers are used to specify the allowed origins, methods, and headers for cross-origin requests.


// so typically in api request we directly use domain/users/get without any headers
// but in cors we need to specify the headers in the request to access the api
// example header could be like this


//api/users/me? - when you are logged in and you want to access your profile details then you need to send the token in the header to access the api

// example of headers in api request
// exapmle of login reqest with response like success and bearer token and then we can use that token to access the protected routes like /users/me

// example of login request
// POST /api/login
// body: {
//     "username": "john",
//     "password": "password123"
// }

    // response
// {     "success": true,
//     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTYyODg4ODg4OH0.4f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f" }

// headers: {
//     'Content-Type': 'application/json',
//     'Authorization': 'Bearer token'
// }

app.use('/users', userRoutes);
app.use('/auth', authRoutes);

// use error handler middleware
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});