import db from "../models/index.js";
const { Warehouse } = db;

class WarehouseService {
  // Generate warehouseNumber otomatis dengan format WH_XX
  static async generateWarehouseNumber() {
    try {
      // Count semua warehouse yang sudah ada
      const count = await Warehouse.count();

      // Generate nomor berikutnya dengan format WH_XX (padding dengan 0)
      const nextNumber = count + 1;
      const warehouseNumber = `WH_${String(nextNumber).padStart(2, "0")}`;

      return warehouseNumber;
    } catch (error) {
      throw new Error(`Gagal generate nomor gudang: ${error.message}`);
    }
  }

  // Get all warehouses dengan pagination dan search
  static async getAllWarehouses(page = 1, limit = 10, search = "") {
    try {
      const offset = (page - 1) * limit;
      let where = {};

      if (search) {
        where = {
          [db.Sequelize.Op.or]: [
            { warehouseNumber: { [db.Sequelize.Op.iLike]: `%${search}%` } },
            { warehouseName: { [db.Sequelize.Op.iLike]: `%${search}%` } },
          ],
        };
      }

      const { count, rows } = await Warehouse.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [["createdAt", "DESC"]],
        distinct: true,
      });

      return {
        rows,
        total: count,
        page: parseInt(page),
        totalPages: Math.ceil(count / limit),
      };
    } catch (error) {
      throw new Error(`Gagal mengambil data gudang: ${error.message}`);
    }
  }

  // Get warehouse by ID
  static async getWarehouseById(id) {
    try {
      const warehouse = await Warehouse.findByPk(id);

      if (!warehouse) {
        throw new Error("Gudang tidak ditemukan");
      }

      return warehouse;
    } catch (error) {
      throw new Error(`Gagal mengambil gudang: ${error.message}`);
    }
  }

  // Create warehouse dengan auto-generated number
  static async createWarehouse(warehouseName, remarks, warehousesLocation) {
    try {
      // Validasi input
      if (!warehouseName || warehouseName.trim() === "") {
        throw new Error("Nama gudang harus diisi");
      }

      // Generate warehouse number
      const warehouseNumber = await this.generateWarehouseNumber();

      // Create warehouse
      const warehouse = await Warehouse.create({
        warehouseNumber,
        warehouseName,
        remarks,
        warehousesLocation,
      });

      return warehouse;
    } catch (error) {
      throw new Error(`Gagal membuat gudang: ${error.message}`);
    }
  }

  // Update warehouse
  static async updateWarehouse(id, data) {
    try {
      const warehouse = await Warehouse.findByPk(id);
      if (!warehouse) {
        throw new Error("Gudang tidak ditemukan");
      }

      // Validasi input jika warehouseName diubah
      if (data.warehouseName && data.warehouseName.trim() === "") {
        throw new Error("Nama gudang tidak boleh kosong");
      }

      await warehouse.update({
        warehouseName: data.warehouseName || warehouse.warehouseName,
        remarks: data.remarks !== undefined ? data.remarks : warehouse.remarks,
        warehousesLocation:
          data.warehousesLocation !== undefined
            ? data.warehousesLocation
            : warehouse.warehousesLocation,
      });

      return warehouse;
    } catch (error) {
      throw new Error(`Gagal update gudang: ${error.message}`);
    }
  }

  // Delete warehouse
  static async deleteWarehouse(id) {
    try {
      const warehouse = await Warehouse.findByPk(id);
      if (!warehouse) {
        throw new Error("Gudang tidak ditemukan");
      }

      await warehouse.destroy();
      return { success: true, message: "Gudang berhasil dihapus" };
    } catch (error) {
      throw new Error(`Gagal menghapus gudang: ${error.message}`);
    }
  }
  //count total warehouse
  static async countWarehouses() {
    try {
      const count = await Warehouse.count();
      return count;
    } catch (error) {
      throw new Error(`Gagal menghitung gudang: ${error.message}`);
    }
  }

  // get all warehouses name & id for filter options
  static async getAllWarehousesOptions() {
    try {
      const warehouses = await Warehouse.findAll({
        attributes: ["id", "warehouseName"],
      });
      return warehouses;
    } catch (error) {
      throw new Error(`Gagal mengambil data gudang: ${error.message}`);
    }
  }
}

export default WarehouseService;
