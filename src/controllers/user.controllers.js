// user contoller to get user details and update user details and delete user details using mock data
// what is crud operations

// create, read, update, delete


const users = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com'
    },
    {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@example.com'
    },
    {
        id: 3,
        name: 'Riya Khan',
        email: 'riya.khan@example.com'
    }
];


// get all users

const getAllUsers = (req, res) => {
    res.status(200).json(users);
    console.log('Get all users is used');
}

// get user by id
const getUserById = (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        res.status(200).json(user);
    } else {src
        res.status(404).json({ reason: 'User not found' });    
    } 
    console.log('Get user by id is used');
}

export default {
    getAllUsers,
    getUserById
}