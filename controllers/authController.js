import User from '../models/User.js'; 
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'; 

import dotenv from "dotenv" ;
dotenv.config();

export const register=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body; 

        const userExists=await User.findOne({email});
        if (userExists){
            return res.status(400).json({
                success:false,message:'User alredy exists'
            });
        }


        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const user=await User.create({
            name,
            email,
            password:hashedPassword,
            role:role || 'member'
        });


        res.status(201).json({
            success:true,
            message:'User registered successfully',
            data:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role 
            }
        }); 
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}; 



export const login=async(req,res)=>{
    try{
        const {email,password}=req.body; 

        const user=await User.findOne({email}).select('+password');
        if (!user){
            return res.status(401).json({
                success:false,
                message:'Invalid credentials'
            });
        }

        const isMatch=await bcrypt.compare(password,user.password); 
        if (!isMatch){
            return res.status(401).json({
                success:false,
                message:'Invalid credentials'
            });
        } 


        const token=jwt.sign(
            {id:user._id,role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:'1d'}
        ); 


        res.status(200).json({
            success:true,
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });
    }
    catch(error){
        res.status(500).json(
            {
                success:false,
                message:error.message
            }
        );
    }
};

