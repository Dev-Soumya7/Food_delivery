import { sendOtpMail } from "../config/utils/mail.js";
import genToken from "../config/utils/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
export const signUp = async (req,res) =>{
    try {
        const {fullName, email, password, mobile, role} = req.body;
        let user = await User.findOne({email});
        if(user){
            return res.status(400).json({message: "User already exist."});
        }
        if(password.length<6){
            return res.status(400).json({message: "Password must be atleast 6 characters."});
        }
        if(mobile.length<10){
            return res.status(400).json({message: "mobile no. must be atleast 10 digits."});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        user = await User.create({
            fullName,
            mobile,
            email,
            role,
            password: hashedPassword
        })
        const token = await genToken(user._id)
        res.cookie("token",token,{
            secure: true, //for codespaces
            sameSite: "none", //for codespaces
            maxAge: 7*24*60*60*1000,
            httpOnly : true
        })
        return res.status(201).json(user)
    } catch (error) {
        return res.status(500).json(`sign up error ${error}`)
    }
}
export const signIn = async (req, res) =>{
    try {
        const {email,password} = req.body
        let user = await User.findOne({email})
        if(!user) {
            return res.status(400).json({message : "User does not exist."})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message: "Incorrect password."})
        }
        const token = await genToken(user._id)
        res.cookie("token", token, {
            secure: true, //for cdoespaces
            sameSite: "none", //for codespaces
            maxAge: 7*24*60*60*1000,
            httpOnly: true
        }) 
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json(`sign In error ${error}`)
    }
}
export const signOut = async (req, res) =>{
    try {
        res.clearCookie("token")
        return res.status(200).json({message: "log out successfully."})
    } catch (error) {
        return res.status(500).json(`sign out error ${error}`)
    }
}
export const sendOtp = async (req, res) => {
    try {
        const {email} = req.body
        const user = await User.findOne({email})
        if(!user) {
            return res.status(400).json({message:"User does not exist."})
        }
        // generating 4 digit otp
        const otp = Math.floor(1000 + Math.random() *9000).toString();
        user.resetOtp = otp;
        user.otpExpires = Date.now() + 5*60*1000;
        user.isOtpVerified = false;
        await user.save()
        await sendOtpMail(email, otp);
        return res.status(200).json({message :"otp sent successfully"})
    } catch (error) {
       console.error("SEND OTP ERROR:", error);
  return res.status(500).json({
    message: "Send OTP failed",
    error: error.message,
  });

    }
}
export const verifyOtp = async (req,res)=>{
    try {
        const {email,otp} = req.body
        if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP required" });
    }
        const user = await User.findOne({email})
        if(!user || user.resetOtp!= otp || user.otpExpires<Date.now()){
            return res.status(400).json({message:"invalid/expired otp"})
        }
        user.isOtpVerified= true;
        user.resetOtp= undefined;
        user.otpExpires = undefined;
        await user.save()
        return res.status(200).json({message: "otp verified successfully"})
    } catch (error) {
        return res.status(500).json(`verify otp error ${error}`)
    }
}

export const resetPassword = async (req, res)=>{
    try {
        const {email, newPassword} = req.body
        const user = await User.findOne({email})
        if(!user) {
            return res.status(400).json({message: "user does not exist"})
        }
        else if (!user.isOtpVerified) {
            return res.status(400).json({message: "verify your otp"})
        } else {
            const hashedPassword =await bcrypt.hash(newPassword, 10)
            user.password = hashedPassword;
            user.isOtpVerified = false
            await user.save()
            return res.status(200).json({message: "password reset successfully"})
        }
    } catch (error) {
        return res.status(500).json(`reset password error ${error}`)
    }
}
export const googleAuth = async (req, res) => {
    try {
        const {fullName, email, mobile, role} = req.body
        let user =await User.findOne({email});
        if(!user){
            user = await User.create({
                fullName, email, mobile, role
            })
        }
        const token = await genToken(user._id)
        res.cookie("token", token, {
            secure: true, //for cdoespaces
            sameSite: "none", //for codespaces
            maxAge: 7*24*60*60*1000,
            httpOnly: true
        }) 
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json(`googleAuth error ${error}`)
    }
    
}