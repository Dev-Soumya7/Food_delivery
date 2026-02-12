import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";
import userRouter from "./routes/user.routes.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 8000;
app.use(cors({
    origin: ["http://localhost:5173", "https://ominous-space-broccoli-69rrrvwj9xx7crqg7-5173.app.github.dev"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.listen(port,"0.0.0.0",()=>{
    connectDB()
    console.log(`server started at ${port}`);
})
