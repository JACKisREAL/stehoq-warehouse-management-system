import { body, validationResult } from 'express-validator';

class OutboundValidations {
    // Validasi input untuk fungsi createWOOutbound
    // Body yang diharapkan: { warehouseName, storageBinAddress, assetName, quantity, remark?, status? }
    // workOrderNumber & category di-generate di backend.
    static validateCreateWOOutbound() {
        return [
            body('warehouseName')
                .trim()
                .notEmpty()
                .withMessage('warehouseName tidak boleh kosong')
                .isLength({ min: 2, max: 60 })
                .withMessage('warehouseName harus 2-60 karakter'),
            body('storageBinAddress')
                .trim()
                .notEmpty()
                .withMessage('storageBinAddress tidak boleh kosong')
                .isLength({ min: 1, max: 10 })
                .withMessage('storageBinAddress maksimal 10 karakter'),
            body('assetName')
                .trim()
                .notEmpty()
                .withMessage('assetName tidak boleh kosong')
                .isLength({ min: 1, max: 100 })
                .withMessage('assetName maksimal 100 karakter'),
            body('quantity')
                .notEmpty()
                .withMessage('quantity tidak boleh kosong')
                .bail()
                .isInt({ min: 1 })
                .withMessage('quantity harus bilangan bulat >= 1')
                .toInt(),
            body('remark')
                .optional({ nullable: true })
                .isString()
                .withMessage('remark harus berupa string'),
            body('remarks')
                .optional({ nullable: true })
                .isString()
                .withMessage('remarks harus berupa string'),
            body('status')
                .optional({ nullable: true })
                .isIn(['To-Do', 'On Progress', 'Done'])
                .withMessage("status harus salah satu dari: 'To-Do', 'On Progress', 'Done'"),
        ];
    }

    // Validasi untuk scan outbound (createOutbound)
    // Body yang diharapkan: { labelCode, WOOutboundID, scannedBy? }
    static validateScanOutbound() {
        return [
            body('labelCode')
                .trim()
                .notEmpty()
                .withMessage('labelCode tidak boleh kosong')
                .isLength({ min: 1, max: 15 })
                .withMessage('labelCode maksimal 15 karakter'),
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

export default OutboundValidations;
