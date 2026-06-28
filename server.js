import express from "express"
import dotenv from "dotenv" 
import connectDB from "./config.js" 
import cors from "cors"

import bookRoutes from './routes/bookRoutes.js'; 
import memberRoutes from './routes/memberRoutes.js';
import authRoutes from './routes/authRoutes.js'; 

import { errorHandler} from "./middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app=express();
app.use(cors({origin:"*"})); 
app.use(express.json());  

app.use('/api/books',bookRoutes); 
app.use('/api/members',memberRoutes);
app.use('/api/auth',authRoutes);

app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"Route not found"
    });
});

app.use(errorHandler);

const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});

export default app;


