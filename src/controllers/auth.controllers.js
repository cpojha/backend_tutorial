// mock authentication controller to handle login and register using mock data

const users = [
    {
        id: 1,
        username: 'john',
        password: 'password123'
    },
    {   id: 2,
        username: 'jane',
        password: 'password456'
    }
];

// singnup controller
const signup = (req, res) => {
    const { username, password } = req.body;    
    const userExists = users.find(u => u.username === username);
    if (userExists) {
        return res.status(400).json({ reason: 'Username  already exists' });
    }
    const newUser = {
        id: users.length + 1,
        username,
        password
    };
    users.push(newUser);
    return res.status(201).json({ message: 'User created successfully' });
}

// login controller
const login = (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        return res.status(200).json({ message: 'Login successful' });
    } else {
        return res.status(401).json({ reason: 'Invalid username or password' });
    }
}


// controllers kyahota hai
// controllers are used to handle the logic for the routes. They are responsible for processing the request, interacting with the database, and sending the response back to the client.

// controller = worker - it is responsible for doing the work for the route. It is responsible for processing the request, interacting with the database, and sending the response back to the client.

export default {
    signup,
    login
}