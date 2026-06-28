import {body,validationResult} from 'express-validator'; 

export const validateField=(req,res,next)=>{
    const errors=validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).json({
            success:false,
            message:errors.array().map(err => err.msg).join(', ')
        });
    }
    next();
}; 

export const registerValidator=[
    body('name').trim().notEmpty().withMessage('Please add a name'),
    body('email').isEmail().withMessage('Please add a valid email format'),
    body('password').isLength({min:6}).notEmpty().withMessage('Password must be at least 6 characters'),
    validateField
];


export const bookValidator=[
    body('title').trim().notEmpty().withMessage('Please add a book title'),
    body('author').trim().notEmpty().withMessage('Please add an author'),
    body('isbn').trim().notEmpty().withMessage('Please add an ISBN'),
    body('category').trim().notEmpty().withMessage('Please add a category'),
    body('quantity').isInt({min:0}).withMessage('Quantity cannot be negative and must be a number'),
    validateField
];

