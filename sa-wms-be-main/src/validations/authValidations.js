import { body, validationResult } from 'express-validator';

class AuthValidations {
    // Validasi untuk Register
    static registerValidation() {
        return [
            body('email')
                .isEmail()
                .withMessage('Email tidak valid')
                .normalizeEmail(),
            // body('password')
            //     .isLength({ min: 8 })
            //     .withMessage('Password minimal 8 karakter')
            //     .matches(/[A-Z]/)
            //     .withMessage('Password harus memiliki minimal 1 huruf besar')
            //     .matches(/[0-9]/)
            //     .withMessage('Password harus memiliki minimal 1 angka')
            //     .matches(/[!@#$%^&*(),.?":{}|<>]/)
            //     .withMessage('Password harus memiliki minimal 1 karakter spesial (!@#$%^&*(),.?\":{}|<>)'),
            body('password')
                .isLength({ min: 8 })
                .matches(/[A-Z]/)
                .matches(/[a-z]/)
                .matches(/[0-9]/)
                .matches(/[!@#$%^&*(),.?":{}|<>]/)
                .withMessage('Kata sandi harus terdiri dari setidaknya 8 karakter dengan huruf besar, huruf kecil, karakter spesial,dan angka'),
            body('confirmPassword')
                .custom((value, { req }) => value === req.body.password)
                .withMessage('Konfirmasi password tidak sesuai')
        ];
    }

    // Validasi untuk Login
    static loginValidation() {
        return [
            body('email')
                .isEmail()
                .withMessage('Email tidak valid')
                .normalizeEmail(),
            body('password')
                .notEmpty()
                .withMessage('Password tidak boleh kosong')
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

export default AuthValidations;
