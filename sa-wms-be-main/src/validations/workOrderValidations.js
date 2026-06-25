import { body, validationResult, param } from 'express-validator';

class WorkOrderValidations {
    // Validasi untuk Create/Update work order
    static validateWorkOrder() {
        return [
            body('category')
                .notEmpty()
                .withMessage('Category tidak boleh kosong')
                .isIn(['Inbound', 'Outbound'])
                .withMessage('Category harus Inbound atau Outbound'),
            body('warehouseID')
                .notEmpty()
                .withMessage('Warehouse tidak boleh kosong')
                .isUUID()
                .withMessage('Warehouse ID harus UUID yang valid'),
            body('storageBinID')
                .notEmpty()
                .withMessage('Storage Bin tidak boleh kosong')
                .isUUID()
                .withMessage('Storage Bin ID harus UUID yang valid'),
            body('assetID')
                .notEmpty()
                .withMessage('Asset tidak boleh kosong')
                .isUUID()
                .withMessage('Asset ID harus UUID yang valid'),
            body('qty')
                .notEmpty()
                .withMessage('Qty tidak boleh kosong')
                .isInt({ min: 1 })
                .withMessage('Qty harus integer dan minimal 1'),
            body('remarks')
                .optional()
                .trim()
        ];
    }

    // Validasi untuk params ID
    static validateWorkOrderId() {
        return [
            param('id')
                .isUUID()
                .withMessage('Work Order ID harus UUID yang valid')
        ];
    }

    // Validasi untuk params category
    static validateCategory() {
        return [
            param('category')
                .isIn(['Inbound', 'Outbound'])
                .withMessage('Category harus Inbound atau Outbound')
        ];
    }

    // Validasi untuk Print Label
    static validatePrintLabel() {
        return [
            body('woID')
                .notEmpty()
                .withMessage('woID tidak boleh kosong')
                .isUUID()
                .withMessage('woID harus UUID yang valid')
        ];
    }

    // Validasi untuk Scan Label
    static validateScanLabel() {
        return [
            param('id')
                .isUUID()
                .withMessage('Work Order ID harus UUID yang valid'),
            body('labelCode')
                .notEmpty()
                .withMessage('labelCode tidak boleh kosong')
                .isString()
                .withMessage('labelCode harus berupa string')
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

export default WorkOrderValidations;
