import Helpers from '../utils/helpers.js';
import { Op } from 'sequelize';
import db from '../models/index.js';
import UserService from '../services/userService.js';
const { User } = db;
class AuthController {
    // Register user baru
    static async register(req, res, next) {
        try {
            const { userName, email, phoneNumber,password } = req.body;
            // Validasi input
            if (!userName || !email || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Username, email, dan password harus diisi'
                });
            }
            // Cek user exist
            const existingUser = await User.findOne({
                where: {
                    [Op.or]: [{ email }, { userName }]
                }
            });
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'Username atau email sudah terdaftar'
                });
            }
            // Buat user baru dengan userNumber otomatis (USER_01, USER_02, dst)
            const user = await UserService.createUser({
                userName,
                email,
                phoneNumber,
                password,
            });
            // Generate token
            const token = Helpers.generateToken(user);
            res.status(201).json({
                success: true,
                message: 'Registrasi berhasil',
                data: {
                    user: user,
                    token
                }
            });
        } catch (error) {
            next(error);
        }
    }
    // Login user
    static async login(req, res, next) {
        try {
            const { email, password } = req.body;
            // Validasi input
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Email dan password harus diisi'
                });
            }
            // Cari user
            const user = await User.findOne({
                where: { email }
            });
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'Email atau password salah'
                });
            }
            // Verifikasi password
            const isValidPassword = await user.comparePassword(password);
            if (!isValidPassword) {
                return res.status(401).json({
                    success: false,
                    message: 'Email atau password salah'
                });
            }
            // Generate token
            const token = Helpers.generateToken(user);
            res.json({
                success: true,
                message: 'Login berhasil',
                data: {
                    user: user.toJSON(),
                    token
                }
            });
        } catch (error) {
            next(error);
        }
    }
    // Get current user profile
    static async getProfile(req, res) {
        res.json({
            success: true,
            data: { user: req.user }
        });
    }
    static async getAllUsers(req, res, next) {
        try {
            const users = await User.findAll({
                attributes: { exclude: ['password'] }
            });
            res.json({
                success: true,
                data: { users }
            });
        } catch (error) {
            next(error);
        }
    }
}
export default AuthController;