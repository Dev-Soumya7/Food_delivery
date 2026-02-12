import React, { useState } from 'react'
import { LuEye } from "react-icons/lu";
import { LuEyeClosed } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from '../App';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../utils/firebase';
import { ClipLoader } from 'react-spinners';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';
function SignIn() {
    const primaryColor = "#15616D";
    const hoverColor = "#0F4A54";
    const bgColor = "#F7F9FC";
    const borderColor = "#94B3B9";
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const [email, setEmail] =useState("");
    const [password, setPassword] =useState("");
    // const [mobile, setMobile] =useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const handelSignIn = async () => {
        setLoading(true)
        try{
            const result = await axios.post(`${serverUrl}/api/auth/signin`,{  //for codespaces we have to give this type of url
                email,password
            },{withCredentials:true})
            dispatch(setUserData(result.data))
            setError("")
            setLoading(false)
        }catch(error){
            setError(error?.response?.data?.message)
            setLoading(false)
    }}
    const handelGoogleAuth = async ()=>{
            const provider = new GoogleAuthProvider()
            provider.setCustomParameters({
                prompt: "select_account"
            });
            const result = await signInWithPopup(auth, provider)
            try {
                const {data} = await axios.post(`${serverUrl}/api/auth/google-auth`,{
                    email: result.user.email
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
                <p className= {`text-gray-600 mb-8`}>Your favorites are waiting. Sign in to savor.</p>
                {/* email */}
                <div className='mb-2'><label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
                <input type="email" className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Mail here..' style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setEmail(e.target.value)} value={email} required/></div>
                {/* mobile
                <div className='mb-2'><label htmlFor="mobile " className='block text-gray-700 font-medium mb-1'>Mobile No.</label>
                <input type="text" className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Mobile Number here..' style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setMobile(e.target.value)} value={mobile}/></div> */}
                {/* i will try using it in different way */}
                {/* password */}
                <div className='mb-2'><label htmlFor="password" className='block text-gray-700 font-medium mb-1'>Password</label>
                <div className='relative'><input type={`${showPassword?"text":"password"}`} className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Password here..' style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setPassword(e.target.value)} value={password} required/>
                <button className='absolute right-3 cursor-pointer top-3.5 text-gray-500' onClick={()=>setShowPassword(prev=>!prev)}>{!showPassword?<LuEye />:<LuEyeClosed />}</button>  </div>
                </div>
                <div className='text-right mb-4 text-[#15616D] font-medium cursor-pointer' onClick={()=> navigate("/forgot-password")}>Forgot Password</div> {/*here forgot-password is defined and its rout is given in app.jsx file*/}
            <button className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#15616D] text-white hover:bg-[#0F4A54] cursor-pointer`} onClick={handelSignIn} disabled={loading}>{loading?<ClipLoader size={20} color='white' />: "Sign In" }</button>
            {error && <p className='text-red-500 text-center text-xs my-5'>*{error}</p>}
            <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-2 py-1 transition-duration-200 border-gray-200 hover:bg-gray-200 cursor-pointer' onClick={handelGoogleAuth}><FcGoogle size={20}/><span>SignIn with Google</span></button>
            <p className='text-center mt-1 cursor-pointer' onClick={()=>navigate("/signup")}>Want to create a new Account? <span className='text-[#15616D]'>SignUp</span></p>
            </div>
            
        
    </div>
    )
}

export default SignIn