// user Controller
import db from '../models/index.js';
import UserService from '../services/userService.js';

const { User } = db;

class UserController {
    static async createUser(req, res) {
        try {
            const user = await UserService.createUser(req.body);
            res.status(201).json({
                success: true,
                message: 'User berhasil dibuat',
                data: user
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async getAllUsers(req, res) {
        try {
            const { page = 1, limit = 10, search = '' } = req.query;        

            const users = await UserService.getAllUsers(page, limit, search);
            res.status(200).json({
                success: true,
                message: 'Users retrieved successfully',
                data: users.rows,
                pagination: {
                    total: users.total,
                    page: users.page,
                    totalPages: users.totalPages
                }
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async getUserById(req, res) {
        try {
            const user = await UserService.getUserById(req.params.id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json({
                success: true,
                message: 'User retrieved successfully',
                data: user
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async updateUser(req, res) {
        try {

            const { userName, email, password, phoneNumber } = req.body;

            // hanya masukkan field yang dikirim
            const updateData = {};

            if (userName) updateData.userName = userName;
            if (email) updateData.email = email;
            if (password) updateData.password = password;
            if (phoneNumber) updateData.phoneNumber = phoneNumber;

            const updatedUser = await UserService.updateUser(
                req.params.id,
                updateData
            );

            if (!updatedUser) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: updatedUser
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async deleteUser(req, res) {
        try {
            const deleted = await UserService.deleteUser(req.params.id);
            if (!deleted) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json({
                success: true,
                message: 'User deleted successfully'
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default UserController;