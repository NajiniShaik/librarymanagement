import mongoose from 'mongoose';

const BorrowSchema=new mongoose.Schema({
    memberId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    bookId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Book',
        required:true
    },
    borrowDate:{
        type:Date,
        default:Date.now
    },
    returnDate:{
        type:Date
    },
    status:{
        type:String, 
        enum:['borrowed','returned'],
        default:'borrowed'
    }
},{
    timestamps:true 
});

export default mongoose.model('Borrow',BorrowSchema);