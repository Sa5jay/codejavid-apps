import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB connected"))
.catch((err)=>{
     console.error(`MongoDB connection error: ${err.message}`);
     process.exit(1);
});

app.listen(PORT, ()=>{
    console.log(`Server is running on http//localhost:${PORT}`)
})