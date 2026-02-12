import React, { useState } from "react";
import { IoReturnUpBackOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";
import axios from 'axios';
import { ClipLoader } from "react-spinners";
function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate();
    const handelSendOtp = async ()=>{
        if (!email) {
        setError("Email is required");
        return;
    }
        setLoading(true)
        try {
            const result= await axios.post(`${serverUrl}/api/auth/send-otp`, {email}, {withCredentials:true})
            console.log(result);
            setError("")
            setStep(2);
            setLoading(false)
        } catch (error) {
            setError(error?.response?.data?.message)
            setLoading(false)
        }
    }
    const handelVerifyOtp = async ()=>{
        setLoading(true)
        try {
            const result= await axios.post(`${serverUrl}/api/auth/verify-otp`, {email,otp: otp.trim()}, {withCredentials:true})
            console.log(result);
            setError("")
            setStep(3);
            setLoading(false)
        } catch (error) {
            setError(error?.response?.data?.message)
            setLoading(false)
        }
    }
    const handelResetPassword = async ()=>{

        if (newPassword !== confirmPassword) {
            return setError("Password does not match");
        }
        setLoading(true)
        try {
            const result= await axios.post(`${serverUrl}/api/auth/reset-password`, {email,newPassword }, {withCredentials:true})
            setError("")
            console.log(result);
            setLoading(false)
            navigate("/signin")
        } catch (error) {
            setError(error?.response?.data?.message)
            setLoading(false)
        }
    }
    return(
        <div className='flex w-full items-center justify-center min-h-screen p-4 bg-[#F7F9FC]'>
            <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-8 '>
                <div className='flex items-center gap-4 mb-4'>
                    <IoReturnUpBackOutline size={20} className='text-[#15616D] cursor-pointer' onClick={()=> navigate("/signin") }/>
                    <h1 className='text-2xl font-bold text-center text-[#15616D]'>Forgot Password</h1>
                </div>
                {step==1 
                && 
                <div><div className='mb-6'><label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
                <input type="email" className='w-full border border-[#94b3b9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter your Mail here..' onChange={(e)=>{setEmail(e.target.value) ; setError("")}} value={email}/></div>
                <button className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#15616D] text-white hover:bg-[#0F4A54] cursor-pointer`} onClick={handelSendOtp} disabled={loading}>{loading?<ClipLoader size={20} color='white'/>: "Send Otp"}</button>
                {error && <p className='text-red-500 text-center text-xs my-5'>*{error}</p>}
                </div>}
                {step==2
                && 
                <div><div className='mb-6'><label htmlFor="otp" className='block text-gray-700 font-medium mb-1'>OTP</label>
                <input type="text" className='w-full border border-[#94b3b9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter OTP..' onChange={(e)=>setOtp(e.target.value)} value={otp}/></div>
                <button className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#15616D] text-white hover:bg-[#0F4A54] cursor-pointer`} onClick={handelVerifyOtp} disabled={loading}>{loading?<ClipLoader size={20} color='white'/>:Verify}</button>
                {error && <p className='text-red-500 text-center text-xs my-5'>*{error}</p>}
                </div>}
                {step==3
                && 
                <div><div className='mb-6'><label htmlFor="newPassword" className='block text-gray-700 font-medium mb-1'>Enter New Password</label>
                <input type="password" className='w-full border border-[#94b3b9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Enter New Password' onChange={(e)=>setNewPassword(e.target.value)} value={newPassword}/></div>
                <div className='mb-6'><label htmlFor="newPassword" className='block text-gray-700 font-medium mb-1'>Confrim Password</label>
                <input type="password" className='w-full border border-[#94b3b9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#15616D]!' placeholder='Confirm Password' onChange={(e)=>setConfirmPassword(e.target.value)} value={confirmPassword}/></div>
                {error && <p className='text-red-500 text-center text-xs my-5'>*{error}</p>}
                <button className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#15616D] text-white hover:bg-[#0F4A54] cursor-pointer`} onClick={handelResetPassword} disabled={loading}>{loading?<ClipLoader size={20} color='white'/>:"Reset Password"}</button>
                </div>}
            </div>
        </div>
    )
}
export default ForgotPassword