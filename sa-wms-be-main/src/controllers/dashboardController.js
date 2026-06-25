import WarehouseService from '../services/warehouseService.js';
import UserService from '../services/userService.js';
import SupplierService from '../services/supplierService.js';
import AssetService from '../services/assetService.js';
import StorageBinService from '../services/storageBinService.js';


class WarehouseController {

    static async getStatic(req, res, next) {
        try {
            const userCount = await UserService.countUsers();
            const supplierCount = await SupplierService.countSuppliers();
            const assetCount = await AssetService.countAssets();
            const storageBinCount = await StorageBinService.countStorageBins();
            const warehouseCount = await WarehouseService.countWarehouses();
            res.json({
                success: true,
                //tambahkan deskripsi untuk total count
                message: 'Total count dari semua entitas',
                total: {
                    users: userCount,
                    suppliers: supplierCount,
                    assets: assetCount,
                    storageBins: storageBinCount,
                    warehouses: warehouseCount
                }
            });
        } catch (error) {
            next(error);
        }
    }
}
export default WarehouseController;