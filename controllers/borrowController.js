import Borrow from '../models/Borrow.js'; 
import Book from '../models/Book.js'; 


export const borrowBook=async (req,res)=>{
    try{
        const bookId=req.params.id;
        const memberId=req.user.id; 

        const alreadyBorrowed=await Borrow.findOne({
            memberId,
            bookId,
            status:'borrowed'
        }); 

        if (alreadyBorrowed){
            return res.status(400).json({
                success:false,
                message:"Your have already borrowed this book."
            });
        }


        const book=await Book.findOneAndUpdate(
            {
                _id:bookId,
                availableQuantity:{$gt:0}
            },{
                $inc:{availableQuantity:-1}
            },
            {new: true}
        ); 

        if (!book){
            return res.status(400).json({
                success:false,
                message:'Book is currently unavailable'
            })
        }


        const borrowRecord=await Borrow.create({
            memberId,
            bookId,
            borrowDate:new Date(),
            status:"borrowed"
        });

        return res.status(201).json({
            success:true,
            message:'Book borrowed successfully',
            data:borrowRecord
        });

    }catch(error){
        res.status(500).json({
                success:false,
                message:error.message
            });
    }
};



export const returnBook=async(req,res)=>{
    try{
        const bookId=req.params.id;
        const memberId=req.user.id;

        const borrowRecord=await Borrow.findOne({
            memberId,
            bookId,
            status:'borrowed'
        }); 

        if (!borrowRecord){
            return res.status(404).json({
                success:false,
                message:'Active borrow record not found for this book'
            });
        }


        borrowRecord.status='returned'; 
        borrowRecord.returnDate=new Date();
        await borrowRecord.save(); 

        const book=await Book.findById(bookId);
        
        if (book){
            book.availableQuantity +=1;
            await book.save();
        }

        res.status(200).json({
            success:true,
            message:'Book returned successfully',
            data:borrowRecord
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

export const getMyBorrowBooks=async(req,res)=>{
    try{
        const records=await Borrow.find({
            memberId:req.user.id
        }).populate('bookId');

        res.status(200).json({
            success:true,
            count:records.length,
            data:records 
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}; 

