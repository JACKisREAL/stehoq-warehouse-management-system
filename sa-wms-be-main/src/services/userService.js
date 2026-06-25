import db from '../models/index.js';
const { User } = db;

class UserService {
    // Generate userNumber otomatis dengan format USER_XX
    static async generateUserNumber() {
        try {
            // Count semua user yang sudah ada
            const count = await User.count();

            // Generate nomor berikutnya dengan format USER_XX (padding dengan 0)
            const nextNumber = count + 1;
            const userNumber = `USER_${String(nextNumber).padStart(2, '0')}`;

            return userNumber;
        } catch (error) {
            throw new Error(`Gagal generate nomor user: ${error.message}`);
        }
    }

    // Create user dengan auto-generated number
    static async createUser(userData) {
        try {
            // Generate user number
            const userNumber = await this.generateUserNumber();

            // Create user
            const user = await User.create({
                userNumber,
                ...userData
            });

            return user;
        } catch (error) {
            throw new Error(`Gagal membuat user: ${error.message}`);
        }
    }
    //gunakan fungsi paggination dan search untuk getAllUsers
    static async getAllUsers(page = 1, limit = 10, search = '') {
        try {
            const offset = (page - 1) * limit;
            let where = {};

            if (search) {
                where = {
                    [db.Sequelize.Op.or]: [
                        { userName: { [db.Sequelize.Op.iLike]: `%${search}%` } },
                        { userNumber: { [db.Sequelize.Op.iLike]: `%${search}%` } }
                    ]
                };
            }

            const { count, rows } = await User.findAndCountAll({
                where,
                limit: parseInt(limit),
                offset: parseInt(offset),
                order: [['createdAt', 'DESC']],
                distinct: true
            });
            return {
                rows,
                total: count,
                page: parseInt(page),
                totalPages: Math.ceil(count / limit)
            };
        } catch (error) {
            throw new Error(`Gagal mengambil users: ${error.message}`);
        }
    }

    static async getUserById(id) {
        try {
            const user = await User.findByPk(id);
            if (!user) {
                throw new Error("User tidak ditemukan");
            }
            return user;
        } catch (error) {
            throw new Error(`Gagal mengambil user: ${error.message}`);
        }
    }
    static async updateUser(id, userData) {
        try {
            const user = await User.findByPk(id);
            if (!user) {
                throw new Error("User tidak ditemukan");
            }
            await user.update(userData);
            return user;
        } catch (error) {
            throw new Error(`Gagal memperbarui user: ${error.message}`);
        }
    }
    static async deleteUser(id) {
        try {
            const user = await User.findByPk(id);
            if (!user) {
                throw new Error("User tidak ditemukan");
            }
            await user.destroy();
            return user;
        } catch (error) {
            throw new Error(`Gagal menghapus user: ${error.message}`);
        }
    }

    //count total user
    static async countUsers() {
        try {
            const count = await User.count();
            return count;
        } catch (error) {
            throw new Error(`Gagal menghitung user: ${error.message}`);
        }
    }
}

export default UserService;
