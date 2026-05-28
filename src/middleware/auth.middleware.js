// what is authentication middleware?
// authentication middleware is a function that is used to verify the identity of the user before allowing them to access certain routes or resources. It is used to ensure that only authenticated users can access protected routes in the application.
// it typically checks for the presence of a valid authentication token (like JWT) in the request headers and validates it.


// if user is using api gatway of api/v1/users/me then we need to check if the user is authenticated or not before allowing them to access the api.

const authenticate = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer token

    if (!token) {
        return res.status(401).json({ reason: 'No token provided' });
    }
    if (token === 'valid-token') {
        next(); // token is valid, proceed to the next middleware or route handler
    } else {
        return res.status(403).json({ reason: 'Invalid token' });
    }   


    /// why we use validation  

    /// to ensure our api req gets validated data before it reaches the controller and we can avoid unnecessary processing in the controller if the data is invalid. It also helps to maintain the integrity of the data being stored in the database.

    // we should never trust the frontend beacuse wo humare controll me nahi hai toh wo kuch bhi bhej sakta hai toh humko hamesha validation karna chahiye ki jo data humare controller me ja raha hai wo valid hai ya nahi.

    // for example, if we have a route for creating a new user, we can use a validation middleware to check if the required fields are present in the request body and if they are in the correct format before we create the user in the database. This helps to prevent errors and ensures that the data being stored in the database is valid.
};

export default authenticate;