import express from 'express';
import { authMe, updateMe, changePassword } from '../controllers/userControllers.js';

const router = express.Router();

router.get('/me', authMe);
router.put('/me/update', updateMe);
router.put('/me/password', changePassword);

export default router;