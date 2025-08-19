import React, {useState} from 'react'
import {Link ,useNavigate} from 'react-router-dom'
import {Button, Input, Logo} from './index.js'
import {useForm} from 'react-hook-form'
import { AuthContext } from '../context/AuthContext.jsx'

function Signup() {

    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false) 
    const [success, setSuccess] = useState("") 

    const {register, handleSubmit, formState: {errors}} = useForm()
    const {handleRegister} = React.useContext(AuthContext);

    // handle sign-up
    const create = async(data) => {
        
        setError("")
        setSuccess("")
        setLoading(true)

        try{
            const result = await handleRegister(data.name, data.email, data.password)
            
            if(result){
                setSuccess("Account created successfully! Please login.")
                // Redirect to login after a delay
                
            }
        }
        catch(error){
            console.error("Signup error:", error)
            setError(error.response?.data?.message || "Signup failed. Please try again.")
        }
        finally {
            setLoading(false)
        }
    }

  return (

    <div className="flex items-center justify-center mt-8 mb-8">

        <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>

            {/* logo */}
            <div className="mb-2 flex justify-center">
                <span className="flex w-full max-w-[100px] justify-center">
                    <Logo width="100%" />
                </span>
            </div>

            <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>

            <p className="mt-2 text-center text-base text-black/60">
                Already have an account?&nbsp;
                <Link
                    to="/login"
                    className="font-medium text-primary transition-all duration-200 hover:underline"
                >
                    Sign In
                </Link>
            </p>

            {/* show error if it's there */}
            {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

            {/* show success message */}
            {success && <p className="text-green-600 mt-8 text-center">{success}</p>}

            <form className='mt-8' onSubmit={handleSubmit(create)} method='POST'>

                <div className='space-y-5'>

                    {/* name */}
                    <Input
                        label="Full Name: "
                        placeholder="Enter your full name"
                        type="text"
                        {...register("name", {
                            required: "Name is required",
                            minLength: {
                                value: 2,
                                message: "Name must be at least 2 characters"
                            }
                        })}
                    />
                    {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}

                    {/* email */}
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
                    {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}

                    {/* password */}
                    <Input
                        label="Password: "
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters"
                            }
                        })}
                    />
                    {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}

                    {/* submit btn */}
                    <Button 
                        type="submit" 
                        className="w-full text-white"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </Button>

                </div>

            </form>
        </div>

    </div>

  )
}

export default Signup