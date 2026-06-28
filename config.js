import mongoose from "mongoose"

const connectDB=async()=>{
    try{
        const dbUrl=process.env.MONGO_URL  || process.env.DATABASE_URL

        if (!dbUrl){
            throw new Error("Database connection string missing in .env file");
        }

        await mongoose.connect(dbUrl);
        console.log(`MongoDB Connected: ${dbUrl}`);
    }
    catch(error){
        console.error(`Database connection error: ${error.message}`); 
        process.exit(1);
    }
}

export default connectDB;
