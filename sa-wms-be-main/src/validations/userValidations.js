import { body, validationResult } from 'express-validator';
import db from '../models/index.js';

const { User } = db;

class UserValidation {

    static validateCreateUser() {
        return [

            body('userName')
                .notEmpty()
                .withMessage('Username wajib diisi')
                .isLength({ min: 5 })
                .withMessage('Username minimal 5 karakter')
                .custom(async (value) => {
                    const existingUser = await User.findOne({ where: { userName: value } });

                    if (existingUser) {
                        throw new Error('Username sudah digunakan');
                    }

                    return true;
                }),

            body('email')
                .notEmpty()
                .withMessage('Email wajib diisi')
                .isEmail()
                .withMessage('Format email tidak valid')
                .custom(async (value) => {
                    const existingUser = await User.findOne({ where: { email: value } });

                    if (existingUser) {
                        throw new Error('Email sudah digunakan');
                    }

                    return true;
                })
                .normalizeEmail(),

            body('password')
                .notEmpty()
                .withMessage('Password wajib diisi')
                .isLength({ min: 8 })
                .withMessage('Password minimal 8 karakter')
                .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
                .withMessage('Password harus mengandung huruf besar, huruf kecil, dan angka'),

            body('passwordConfirmation')
                .notEmpty()
                .withMessage('Konfirmasi password wajib diisi')
                .custom((value, { req }) => {
                    if (value !== req.body.password) {
                        throw new Error('Konfirmasi password tidak cocok');
                    }
                    return true;
                }),

            body('phoneNumber')
                .optional()
                .isMobilePhone('id-ID')
                .withMessage('Format nomor telepon tidak valid')

        ];
    }
    static validateUpdateUser() {
        return [

            body('userName')
                .optional()
                .isLength({ min: 5 })
                .withMessage('Username minimal 5 karakter')
                .custom(async (value, { req }) => {
                    const existingUser = await User.findOne({ where: { userName: value } });
                    if (existingUser && existingUser.id !== req.params.id) {
                        throw new Error('Username sudah digunakan');
                    }
                    return true;
                }),
            body('email')
                .optional()
                .isEmail()
                .withMessage('Format email tidak valid')
                .custom(async (value, { req }) => {
                    const existingUser = await User.findOne({ where: { email: value } });
                    if (existingUser && existingUser.id !== req.params.id) {
                        throw new Error('Email sudah digunakan');
                    }
                    return true;
                })
                .normalizeEmail(),

            body('password')
                .optional({nullable: true})
                .isLength({ min: 8 })
                .withMessage('Password minimal 8 karakter')
                .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
                .withMessage('Password harus mengandung huruf besar, huruf kecil, dan angka'),

            body('passwordConfirmation')
            .optional({nullable: true})
            .custom((value, { req }) => {
                if (value !== req.body.password) {
                    throw new Error('Konfirmasi password tidak cocok');
                }
                return true;
            }),

            body('phoneNumber')
                .optional()
                .isMobilePhone('id-ID')
                .withMessage('Format nomor telepon tidak valid')

        ];
    }

    static handleValidationErrors(req, res, next) {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            const formattedErrors = errors.array().map(err => ({
                field: err.param,
                message: err.msg
            }));

            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: formattedErrors
            });
        }

        next();
    }
}

export default UserValidation;