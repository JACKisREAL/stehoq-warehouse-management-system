import express from 'express';
import AuthController from '../controllers/authController.js';
import AuthMiddleware from '../middleware/auth.js';
import AuthValidations from '../validations/authValidations.js';
const router = express.Router();
// Public routes
router.post('/register', 
    AuthValidations.registerValidation(),
    AuthValidations.handleValidationErrors(),
    AuthController.register
);
router.post('/login', 
    AuthValidations.loginValidation(),
    AuthValidations.handleValidationErrors(),
    AuthController.login
);
router.get('/', AuthController.getAllUsers);

// Protected route
router.get('/profile', AuthMiddleware.authenticate, AuthController.getProfile);
export default router;