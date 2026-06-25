import express from 'express';
import AuthMiddleware from '../middleware/auth.js';
import DashboardController from '../controllers/dashboardController.js';
const router = express.Router();


router.use(AuthMiddleware.authenticate);
router.get('/stats', DashboardController.getStatic);

export default router;