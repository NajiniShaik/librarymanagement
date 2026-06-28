import express from 'express';
import { register,login } from '../controllers/authController.js';
import { registerValidator} from '../validator/validationRules.js';

const router=express.Router(); 

router.post('/register', registerValidator, register);
router.post('/login',login);

export default router;