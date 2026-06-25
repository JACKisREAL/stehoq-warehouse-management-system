import jwt from 'jsonwebtoken';
import { CATEGORIES } from './constants.js';

class Helpers {
    static generateToken(user) {
        return jwt.sign(
            {
                id: user.id,
                username: user.userName,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );
    }
    static verifyToken(token) {
        try {
            return jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            return null;
        }
    }

    // Validasi apakah category cocok (Asset dan StorageBin category sama)
    static isCompatibleCategory(assetCategory, storageBinCategory) {
        return assetCategory === storageBinCategory;
    }
}
export default Helpers;