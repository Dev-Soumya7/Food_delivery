import mongoose from "mongoose"

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGOODB_URL)
        console.log("DB connected")
    } catch (error) {
        console.log("db error")
    }
}
export default connectDB