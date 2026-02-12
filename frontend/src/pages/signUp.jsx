import React, { useState } from 'react'
import { LuEye } from "react-icons/lu";
import { LuEyeClosed } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import { ServerRouter, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from '../App';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../utils/firebase';
import { ClipLoader } from 'react-spinners'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice';
function SignUp() {
    const primaryColor = "#15616D";
    const hoverColor = "#0F4A54";
    const bgColor = "#F7F9FC";
    const borderColor = "#94B3B9";
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("user");
    const navigate = useNavigate();
    const [fullName, setFullName] =useState("");
    const [email, setEmail] =useState("");
    const [password, setPassword] =useState("");
    const [mobile, setMobile] =useState("");
    const [error, setErr] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const handelSignUp = async () => {
        setLoading(true)
        try{
            const result = await axios.post(`${serverUrl}/api/auth/signup`,{  //for codespaces we have to give this type of url
                fullName,email,password,mobile,role
            },{withCredentials:true})
            dispatch(setUserData(result.data))
            setErr("")
            setLoading(false)
        }catch(error){
            setErr(error?.response?.data?.message)}
            setLoading(false)
    }
    const handelGoogleAuth = async ()=>{
        if(!mobile) {
            return setErr("Mobile No. is required.")
        }
        const provider = new GoogleAuthProvider()
        provider.setCustomParameters({
            prompt: "select_account"
        });
        const result = await signInWithPopup(auth, provider)
        try {
            const {data} = await axios.post(`${serverUrl}/api/auth/google-auth`,{
                fullName : result.user.displayName,
                email: result.user.email,
                role,
                mobile
            },{withCredentials:true})
            dispatch(setUserData(data))
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className='min-h-screen w-full flex items-center justify-center p-4' style={
            {backgroundColor:bgColor}}>
            <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border`} style = {{
                border: `1px solid borderColor`
            }}>
                <h1 className={`text-3xl font-bold mb-2 `} style={{color:primaryColor}}>CraveCart</h1>
                <p className= {`text-gray-600 mb-8`}>Sign up. Crave. Cart. Repeat. Your delicious routine starts here.</p>
                {/* fullname */}
                <div className='mb-2'><label htmlFor="fullName" className='block text-gray-700 font-medium mb-1'>Full Name</label>
                <input type="text" className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Name here..' style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setFullName(e.target.value)} value={fullName} required/></div>
                {/* email */}
                <div className='mb-2'><label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
                <input type="email" className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Mail here..' style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setEmail(e.target.value)} value={email} required/></div>
                {/* mobile */}
                <div className='mb-2'><label htmlFor="mobile " className='block text-gray-700 font-medium mb-1'>Mobile No.</label>
                <input type="text" className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Mobile Number here..' style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setMobile(e.target.value)} value={mobile} required/></div>
                {/* password */}
                <div className='mb-2'><label htmlFor="password" className='block text-gray-700 font-medium mb-1'>Password</label>
                <div className='relative'><input type={`${showPassword?"text":"password"}`} className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Password here..' style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setPassword(e.target.value)} value={password} required/>
                <button className='absolute right-3 cursor-pointer top-3.5 text-gray-500' onClick={()=>setShowPassword(prev=>!prev)}>{!showPassword?<LuEye />:<LuEyeClosed />}</button>  </div>
                </div>
                {/* role */}
                <div className='mb-2'>
                    <label htmlFor="role" className='block text-gray-700 text-sm font-medium mb-3'>
                        I am a
                    </label>
  
                    <div className='flex gap-3'>
                    {["user", "owner", "delivery"].map((r) => (
                    <button
                        key={r}
                        className={`flex-1 border rounded-lg px-2 py-1 text-sm font-medium transition-all duration-200
                            ${role === r 
                            ? 'border-transparent' 
                            : 'border-gray-200 hover:border-gray-300'
                                }`}
                        onClick={() => setRole(r)}
                        style={
                            role === r
                            ? {
                                backgroundColor: `${primaryColor}40`,
                                color: primaryColor,
                                borderColor: `${primaryColor}30`,
                            }:{
                                backgroundColor: '#FFFFFF',
                                color: '#4B5563',
                                }}>
                    <span className="flex items-center justify-center gap-1.5">
                    {/* Minimal icons (optional) */}
                    {r === "user" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                    </svg>
                    )}
                    {r === "owner" && (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3 12v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.134 3-7 3s7-1.343 7-3V6c0 1.657-3.134 3-7 3S3 7.657 3 6v6z" /></svg>
                    )}
                    {r === "delivery" && (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                            <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h4v1a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H20a1 1 0 001-1V5a1 1 0 00-1-1H3z" />
                        </svg>
                        )}
                    <span className="capitalize">
                    {r === "delivery" ? "Delivery Partner" : r}
                        </span>
                    </span>
                </button>))}
            </div>
            </div>
            <button className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#15616D] text-white hover:bg-[#0F4A54] cursor-pointer`} onClick={handelSignUp} disabled={loading}>{loading?<ClipLoader size={20} color='white'/>: "Sign Up"}</button>
            {error && <p className='text-red-500 text-center text-xs my-5'>*{error}</p>}
            <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-2 py-1 transition-duration-200 border-gray-200 hover:bg-gray-200 cursor-pointer' onClick={handelGoogleAuth}><FcGoogle size={20}/ ><span>SignUp with Google</span></button>
            <p className='text-center mt-1 cursor-pointer' onClick={()=>navigate("/signin")}>Already have an Account? <span className='text-[#15616D]'>SignIn</span></p>
            </div>
            
        
    </div>
    )
}

export default SignUp