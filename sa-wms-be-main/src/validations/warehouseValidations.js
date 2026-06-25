import { body, validationResult } from 'express-validator';

class WarehouseValidations {
    // Validasi untuk Create/Update warehouse
    static validateWarehouse() {
        return [
            body('warehouseName')
                .trim()
                .notEmpty()
                .withMessage('Nama gudang tidak boleh kosong')
                .isLength({ min: 2, max: 50 })
                .withMessage('Nama gudang harus 2-50 karakter'),
            body('remarks')
                .optional()
                .trim(),
            body('warehousesLocation')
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

export default WarehouseValidations;
