import express from 'express'

import {
    addBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook
} from '../controllers/bookControllers.js';

import {
    borrowBook,
    returnBook
} from '../controllers/borrowController.js';

import {protect,authorize} from '../middleware/authMiddleware.js';

import { bookValidator } from '../validator/validationRules.js';

const router=express.Router(); 

router.route('/')
.post(protect, authorize('librarian'), bookValidator, addBook)
.get(protect, getAllBooks);

router.route('/:id')
.get(protect, getBookById)
.put(protect, authorize('librarian'), updateBook)
.delete(protect, authorize('librarian'), deleteBook); 

router.post('/:id/borrow',protect, authorize('member'), borrowBook);
router.post('/:id/return' ,protect, authorize('member'),returnBook);

export default router;