import userController from '../controllers/user.controllers.js';
import express from 'express';
import limiter from '../middleware/ratelimit.js';

const router = express.Router();

router.get('/',limiter, userController.getAllUsers);

// api api/users/1 - to get user details by id
router.get('/:id', userController.getUserById);
// routes kya hota hai express me - routes are used to define the endpoints for the api and to handle the requests for those endpoints.


// explain the above code in detail in context of express router and how it works
// the above code is using express router to define the routes for the user related operations. 
// the first route is for getting all users and it is using the limiter middleware to limit the number of requests to 5 per minute. 
// the second route is for getting a user by id and it is using the getUserById controller function to handle the request. 
// when a request is made to /users/1, it will call the getUserById function with the id parameter set to 1 and it will return the user details for that id.

export default router;