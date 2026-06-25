// src/routes/supplierRoutes.js
import express from 'express';
import SupplierController from '../controllers/supplierController.js';
import AuthMiddleware from '../middleware/auth.js';
import SupplierValidations from '../validations/supplierValidations.js';

const router = express.Router();

// Semua route memerlukan autentikasi
router.use(AuthMiddleware.authenticate);

router.post(
  '/',
  SupplierValidations.validateSupplier(),
  SupplierValidations.handleValidationErrors(),
  SupplierController.createSupplier
);

router.get('/', SupplierController.getAll);

router.get('/:id', SupplierController.getById);

router.put(
  '/:id',
  SupplierValidations.validateSupplier(),
  SupplierValidations.handleValidationErrors(),
  SupplierController.update
);

router.delete('/:id', SupplierController.delete);


export default router;