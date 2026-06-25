import express from 'express';
import UserController from '../controllers/userController.js';
import UserValidation from '../validations/userValidations.js';
import Middleware from '../middleware/auth.js';

const router = express.Router();

router.use(Middleware.authenticate);

router.post(
  '/',
  UserValidation.validateCreateUser(),
  UserValidation.handleValidationErrors,
  UserController.createUser
);

router.get('/', UserController.getAllUsers);
router.get('/:id', UserController.getUserById);

router.put(
  '/:id',
  UserValidation.validateUpdateUser(),
  UserValidation.handleValidationErrors,
  UserController.updateUser
);

router.delete('/:id', UserController.deleteUser);

export default router;