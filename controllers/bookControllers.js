import Book from '../models/Book.js'; 


export const addBook=async(req,res)=>{
    try{
        const {title,author,isbn,category,quantity}=req.body;

        const bookExists=await Book.findOne({isbn});
        if (bookExists){
            return res.status(400).json({
                success:false,
                message:'Book with this ISBN alredy Exists'
            });
        } 


        const book=await Book.create({
            title,
            author,
            isbn,
            category,
            quantity, 
            availableQuantity:quantity
        }); 

        res.status(201).json({success:true,data:book});
    }
    catch(error){
        res.status(500).json({success:false,message:error.message});
    }
};


export const getAllBooks=async (req,res)=>{
    try{
        const books=await Book.find();
        res.status(200).json({success:true,count:books.length,data:books});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
};


export const getBookById=async(req,res)=>{
    try{
        const book=await Book.findById(req.params.id); 
        if(!book){
            return res.status(404).json({success:false,message:'Book not found'});
        }

        res.status(200).json({success:true,data:book});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
};


export const updateBook=async(req,res)=>{
    try{
        let book=await Book.findById(req.params.id); 
        if (!book){
            return res.status(404).json({success:false,message:'Book not found'});
        } 

        const {title, author, isbn,category,quantity}=req.body;

        if (title) book.title=title;
        if (author) book.author=author;
        if (isbn) book.isbn=isbn;
        if (category) book.category=category; 

        const borrowedBooks=book.quantity-book.availableQuantity;

        if (quantity !== undefined){

            if (quantity < borrowedBooks){
                return res.status(400).json({
                    success:false,
                    message:"Quantity cannot be less than borrowed books."
                });
            }

            book.quantity=quantity;
            book.availableQuantity=quantity-borrowedBooks;

        }

        await book.save();

        res.status(200).json({success:true,data:book});
    }
    catch(error){
        res.status(500).json({success:false,message:error.message});
    }
};



export const deleteBook=async (req,res)=>{
    try{
        const book=await Book.findById(req.params.id);

        if (!book){
            return res.status(404).json({success:false,message:'Book not found'});
        } 

        await book.deleteOne(); 
        res.status(200).json({success:true,message:'Book removed successfully'});
    }
    catch(error){
        res.status(500).json({success:false,message:error.message});
    }
};

