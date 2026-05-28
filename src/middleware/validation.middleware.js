// what is validation middleware?
// validation middleware is a function that is used to validate the data that is being sent in the request body. It is used to ensure that the data is in the correct format and that it meets the required criteria before it is processed by the controller function. 
// for example, if we have a route for creating a new user, we can use a validation middleware to check if the required fields are present in the request body and if they are in the correct format before we create the user in the database. 
// this helps to prevent errors and ensures that the data being stored in the database is valid.



const validateUserData = (req, res, next) => {
    const { username, email } = req.body;

    // check if username has atleast 5 characters
    if (!username || username.length < 5) {
        return res.status(400).json({ reason: 'Username must be at least 5 characters long' });
    }

    // check if email is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // email format should be like this: username....@domain.com
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ reason: 'Invalid email format' });
    }



    next();

    // why next is used in middleware?
    // next is used to pass the control to the next middleware function in the stack. If we do not call next(), the request will be left hanging and the server will not send a response back to the client.
    // so in the above code, if the validation fails, we send a response back to the client with the error message and we do not call next(). If the validation is successful, we call next() to pass the control
}

export default validateUserData;