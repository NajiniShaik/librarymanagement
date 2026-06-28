import User from "../models/User.js"

export const getAllMembers=async(req,res)=>{
    try{
        const members=await User.find({role:'member'}); 
        res.status(200).json({success:true,count:members.length,data:members});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
};

export const deleteMember=async(req,res)=>{
    try{
        const member=await User.findById(req.params.id);
        if (!member){
            return res.status(404).json({success:false,message:'Member not found'});
        }  

        if (member.role !== 'member'){
            return res.status(400).json({
                success:false,
                message:'Cannot delete a librarian using this route'
            });
        }
    
        await member.deleteOne(); 
        res.status(200).json({success:true,message:'Member removed successfully'});
    }
    catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}