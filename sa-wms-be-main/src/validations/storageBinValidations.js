import { body, validationResult } from 'express-validator';
import { VALID_STORAGE_BIN_CATEGORIES } from '../utils/constants.js';

class StorageBinValidations {
    // Validasi untuk Create storage bin (storageBinAddress auto-generated)
    static validateCreateStorageBin() {
        return [
            body('warehouseID')
                .notEmpty()
                .withMessage('ID gudang tidak boleh kosong')
                .isUUID()
                .withMessage('ID gudang harus format UUID'),
            body('category')
                .trim()
                .notEmpty()
                .withMessage('Kategori tidak boleh kosong')
                .isIn(VALID_STORAGE_BIN_CATEGORIES)
                .withMessage(`Kategori harus salah satu dari: ${VALID_STORAGE_BIN_CATEGORIES.join(', ')}`),
            body('assetAllocation')
                .notEmpty()
                .withMessage('ID aset tidak boleh kosong')
                .isUUID()
                .withMessage('ID aset harus format UUID'),
            body('remarks')
                .optional()
                .trim()
        ];
    }

    // Validasi untuk Update storage bin (storageBinAddress tidak bisa diubah)
    static validateUpdateStorageBin() {
        return [
            body('warehouseID')
                .optional()
                .isUUID()
                .withMessage('ID gudang harus format UUID'),
            body('category')
                .optional()
                .trim()
                .isIn(VALID_STORAGE_BIN_CATEGORIES)
                .withMessage(`Kategori harus salah satu dari: ${VALID_STORAGE_BIN_CATEGORIES.join(', ')}`),
            body('assetAllocation')
                .optional()
                .isUUID()
                .withMessage('ID aset harus format UUID'),
            body('remarks')
                .optional()
                .trim()
        ];
    }

    // Middleware untuk menangani hasil validasi
    static handleValidationErrors() {
        return (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: 'Validasi gagal',
                    errors: errors.array().map(err => ({
                        field: err.param,
                        message: err.msg
                    }))
                });
            }
            next();
        };
    }
}

export default StorageBinValidations;
