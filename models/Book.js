import mongoose from 'mongoose';

const BookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,'Please add a book title'],
        trim:true 
    },
    author:{
        type:String,
        required:[true,'Please add an author'],
    },
    isbn:{
        type:String,
        required:[true,'Please add an ISBN'],
        unique:true
    },
    category:{
        type:String,
        required:[true,'Please add a category']
    },
    quantity:{
        type:Number,
        required:[true,'Please add total quantity'],
        min:[0,'Qauntity cannot be negative']
    },
    availableQuantity:{
        type:Number,
        required:[true,'Please add available quantity'],
        min:[0,'Available quantity cannot be negative']
    }
},{
    timestamps: true
});

export default mongoose.model('Book',BookSchema);

