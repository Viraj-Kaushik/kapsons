import { createContext, useContext, useState } from "react";
import {useNavigate} from "react-router-dom";
import httpStatus from "http-status";
import axios from "axios";

import server from "../environment.js"


export const AuthContext = createContext({});

const client = axios.create({
    baseURL: `${server}`

})

export const AuthProvider = ( {children} ) => {

    const navigate = useNavigate();

    // const authContext = useContext(AuthContext);

    const[userData, setUserData] = useState(null);

    

    // sign-up

    const handleRegister = async (name, email, password) => {

        try {
            let request = await client.post( "/register", {
            name: name,
            email: email,
            password: password,
            } )

            if(request.status === httpStatus.CREATED){
                return request.data.message || request.data;
            }
            else {
                // If status is not CREATED, throw an error
                throw new Error(`Unexpected status: ${request.status}`);
            }

        }
        catch(err){
            throw err;
        }

    }

    // sign-in

    const handleLogin = async (email, password) => {

        

        try{

            let request = await client.post( "/login", {
                email: email,
                password: password
            } )
            if(request.status === httpStatus.OK){
                // Update user data on successful login
                setUserData(request.data.user);
                // Navigate to dashboard or home
                navigate("/"); // or wherever you want to redirect
                return request.data;
            }

        }
        catch(err){
            throw err;
        }

    }

    
    const data = {
        userData, setUserData, handleRegister, handleLogin
    }

    return(

        <AuthContext.Provider value={data} >
            {children}
        </AuthContext.Provider>

    )

}