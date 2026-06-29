import bcrypt from "bcryptjs";

const User = [
    {
        name:'Admin User',
        email:'admin@gmail.com',
        password: bcrypt.hashSync('123456', 10),
        isAdmin:true,
    },
        {
        name:'John Doe',
        email:'john@gmail.com',
        password: bcrypt.hashSync('123456', 10),
        isAdmin: false,
    },
        {
        name:'Adam Doe',
        email:'adam@gmail.com',
        password: bcrypt.hashSync('123456', 10),
        isAdmin: false,
    },
       
    
];
export default User