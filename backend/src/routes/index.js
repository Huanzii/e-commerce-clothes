import exprees from 'express';
import authRoutes from './authRoute.js';
import userRoutes from './userRpute.js';
import { protectedRoute } from "../middlewares/authMiddleware.js";


const router = (app) => {
    app.use('/auth', authRoutes);
    app.use(protectedRoute); // Bảo vệ tất cả các route sau middleware này phải đăng nhập
    app.use('/users', userRoutes);

};

export default router;