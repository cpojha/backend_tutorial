// what is error handling middleware in express js
// error handling middleware is a function that is used to handle errors that occur in the application. It is used to catch errors that occur in the application and to send a response back to the client with the error message. 
// it is defined after all the other middleware and routes in the application and it takes four parameters: err, req, res, next. 
// when an error occurs in the application, it will be passed to the error handling middleware and it will send a response back to the client with the error message.

// example of error handling middleware

const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ reason: 'Something went wrong!' });
}

// you hit /booking/1234 and in the controller you have some error like database connection error or some other error then that error will be passed to the error handling middleware and it will send a response back to the client with the error message.

// user ke pass 500 error aayega toh wo error handling middleware ke through client ko response bhejega ki kuch galat ho gaya hai aur wo error message client ko dikhayega.


export default errorHandler;

