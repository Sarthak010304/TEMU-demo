import asyncHandler from "../middleware/asyncHandler.js";
import User from '../models/UserModel.js'

//@desc author user & get token
//@route POST/api/users/login
//@acsess Public
const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email});

    if(user){
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin
        });

    }
    else{
        res.status(401);
        throw new Error('Invalid email or password');
    }
    

});

//@desc Register user
//@route post/api/users/login
//@acsess Public
const registerUser = asyncHandler(async (req,res) => {
    res.send('register User');
     
    
});

//@desc Logout User/clear cookie
//@route post/api/users/login
//@acsess private
const logoutUser = asyncHandler(async (req,res) => {
    res.send('logout User');
     
    
});

//@desc get user profile
//@route post/api/users/login
//@acsess Public
const getUserProfile = asyncHandler(async (req,res) => {
    res.send('Get User profile');
     
    
});

//@desc update user profile
//@route put/api/users/login
//@acsess private
const updateUserProfile = asyncHandler(async (req,res) => {
    res.send('Update User profile');
     
    
});

//@desc get user 
//@route post/api/users/profile
//@acsess private/admin

const getUsers = asyncHandler(async (req,res) => {
    res.send('Get User');
     
    
});

//@desc get user by Id
//@route post/api/users/:Id
//@acsess private/admin

const getUserById = asyncHandler(async (req,res) => {
    res.send('Get User By Id');
     

});


//@desc delete user 
//@route post/api/users/profile
//@acsess private/admin

const deleteUser = asyncHandler(async (req,res) => {
    res.send('Delete User');
     
    
});

//@desc update user 
//@route post/api/users/profile
//@acsess private/admin

const updateUser = asyncHandler(async (req,res) => {
    res.send('update User');
     
    
});

export {
    authUser,
    registerUser,
    logoutUser,
    getUsers,
    getUserById,
    getUserProfile,
    updateUserProfile,
    deleteUser,
    updateUser,
};









