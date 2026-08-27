import express from 'express';
import * as authController from '../controllers/authController.js';
import { loginValidation } from '../middleware/validators/authValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', loginValidation, validate, authController.login);
router.post('/logout', authController.logout);
router.get('/me', protect, authController.me);

export default router;
