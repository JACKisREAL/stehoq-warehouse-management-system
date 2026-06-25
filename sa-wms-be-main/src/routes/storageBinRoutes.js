import express from 'express';
import StorageBinController from '../controllers/storageBinController.js';
import StorageBinValidations from '../validations/storageBinValidations.js';
import AuthMiddleware from '../middleware/auth.js';

const router = express.Router();

// Semua route memerlukan autentikasi
router.use(AuthMiddleware.authenticate);

// GET /api/storage-bins - Get all storage bins
router.get('/', StorageBinController.getAll);

// GET /api/storage-bins/options - Get storage bins for options
router.get('/options', StorageBinController.getAllOptions);

// GET /api/storage-bins/:id - Get storage bin by ID
router.get('/:id', StorageBinController.getById);

// POST /api/storage-bins - Create new storage bin
router.post(
    '/',
    StorageBinValidations.validateCreateStorageBin(),
    StorageBinValidations.handleValidationErrors(),
    StorageBinController.create
);

// PUT /api/storage-bins/:id - Update storage bin
router.put(
    '/:id',
    StorageBinValidations.validateUpdateStorageBin(),
    StorageBinValidations.handleValidationErrors(),
    StorageBinController.update
);

// DELETE /api/storage-bins/:id - Delete storage bin
router.delete('/:id', StorageBinController.delete);

export default router;
