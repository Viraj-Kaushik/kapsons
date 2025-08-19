import React,{useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {useForm} from 'react-hook-form'
import { useDispatch } from 'react-redux'
import {Input, Button, Logo} from './index'

import { AuthContext } from '../context/AuthContext'

function Login() {

    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false) // Added missing loading state
    
    const {register, handleSubmit} = useForm()

    const {handleLogin} = React.useContext(AuthContext)

    const login = async(data) => {
        setError("")
        setLoading(true)

        try{
            // Changed to use email instead of username
            const result = await handleLogin(data.email, data.password)
            
            if(result){
                // Login successful, handleLogin will navigate
                console.log("Login successful")
            }

        }
        catch(error){
            console.error("Login error:", error)
            setError(error.response?.data?.message || "Login failed. Please try again.")
        }
        finally {
            setLoading(false)
        }
    }

  return (

    <div className='flex items-center justify-center w-full mt-8 mb-8'>

        <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
            
            {/* logo */}
            <div className="mb-2 flex justify-center">
                <span className="flex w-full max-w-[100px]">
                    <Logo width="100%" />
                </span>
            </div>

            {/* Sign in and if no account then direct to sign up */}
            <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>

            <p className="mt-2 text-center text-base text-black/60">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign Up
                    </Link>
            </p>

            {/* show error if it's there */}
            {error && <p className="text-red-600 mt-8 text-center">{error}</p>} 
            
            {/* form */}
            <form className='mt-8' onSubmit={handleSubmit(login)} method='POST' >

                <div className='space-y-5'>

                  
                    <Input
                        label="Email: "
                        placeholder="Enter your email"
                        type="email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                                message: "Please enter a valid email address"
                            }
                        })}
                    />

                    {/* input for password */}
                    <Input
                        label = "Password : "
                        type = "password"
                        placeholder = "Enter your password"
                        {...register( "password", {
                            required : "Password is required",
                        } ) }
                    />

                    {/* Sign In button */}
                    <Button
                        type="submit"
                        className="w-full text-white"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign in"}
                    </Button>

                </div>

            </form>
        
        </div>
        
    </div>

  )

}

export default Login;