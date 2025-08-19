import { User } from "../models/user.model.js"

import httpStatus from "http-status"
import bcrypt, {hash} from "bcrypt"
import crypto from "crypto"


// login of exiting user

const login = async (req, res) => {

    let {email, password} = req.body;

    if(!email || !password){

        return res.status(400).json({ message: "Please provide email and password" });

    }

    try{

        const user = await  User.findOne( {email} );

        if( !user ){
            
            res.status(httpStatus.NOT_FOUND).json( {message: "Invalid email"} );

        }

        let isPasswordCorrect = await bcrypt.compare(password, user.password);

        if( isPasswordCorrect ){
            return res.status(httpStatus.OK).json({ 
                message: "Login successful", 
                user: { 
                    id: user._id, 
                    name: user.name, 
                    email: user.email 
                } 
            });;
        }
        else{
            return res.status(httpStatus.UNAUTHORIZED).json( {message: "Invalid email or password"} );
        }

    }
    catch(e){

        return res.status(500).json({ message: `Something went wrong ${e}` });

    }

}


// register a new user

const register = async (req, res) => {

    const {name, email, password} = req.body;
    
    try{

        const existingUser = await User.findOne( {email} );
        
        if(existingUser){
            return res.status(httpStatus.FOUND).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        })

        await newUser.save();

        return res.status(httpStatus.CREATED).json({ message: "User Registered" });

    }
    catch(e) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: `Something went wrong ${e}` }); 
    }

}



export { login, register };