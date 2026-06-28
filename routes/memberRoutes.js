import express from 'express'

import { getAllMembers,deleteMember } from '../controllers/memberControllers.js'
import {getMyBorrowBooks} from '../controllers/borrowController.js';
import {protect, authorize} from '../middleware/authMiddleware.js';

const router=express.Router();

router.get('/me/books',protect, authorize('member'), getMyBorrowBooks);

router.route('/').get(protect, authorize('librarian'), getAllMembers);

router.route('/:id').delete(protect, authorize('librarian'), deleteMember); 

export default router;

