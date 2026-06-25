//src/services/supplierService.js

import db from "../models/index.js";

const { Supplier } = db;

class SupplierService {
  static async generateSupplierNumber() {
    try {
      const count = await Supplier.count();
      const number = String(count + 1).padStart(2, "0");
      return `SUP_${number}`;
    } catch (error) {
      throw new Error(`Gagal generate nomor supplier: ${error.message}`);
    }
  }

  static async createSupplier(data) {
    try {
      const supplierNumber = await this.generateSupplierNumber();

      const supplier = await Supplier.create({
        supplierNumber,
        supplierName: data.supplierName,
        supplierCategory: data.supplierCategory,
        address: data.address,
        createAt: new Date(),
        updateAt: new Date(),
      });

      return await this.getSupplierById(supplier.id);
    } catch (error) {
      throw new Error(`Gagal membuat supplier: ${error.message}`);
    }
  }
  static async getAllSuppliers(
    page = 1,
    limit = 10,
    search = "",
    category = "",
  ) {
    try {
      const offset = (page - 1) * limit;

      let where = {};

      if (search) {
        where = {
          [db.Sequelize.Op.or]: [
            { supplierName: { [db.Sequelize.Op.iLike]: `%${search}%` } },
            { supplierNumber: { [db.Sequelize.Op.iLike]: `%${search}%` } },
          ],
        };
      }

      if (category) {
        where = {
          ...where,
          supplierCategory: category,
        };
      }

      const { count, rows } = await Supplier.findAndCountAll({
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
      throw new Error(`Gagal mengambil data supplier: ${error.message}`);
    }
  }

  static async getSupplierById(id) {
    try {
      const supplier = await Supplier.findByPk(id);
      if (!supplier) {
        throw new Error("Supplier tidak ditemukan");
      }
      return supplier;
    } catch (error) {
      throw new Error(`Gagal mengambil data supplier: ${error.message}`);
    }
  }

  static async updateSupplier(id, data) {
    try {
      const supplier = await Supplier.findByPk(id);
      if (!supplier) {
        throw new Error("Supplier tidak ditemukan");
      }
      await supplier.update({
        supplierName: data.supplierName,
        supplierCategory: data.supplierCategory,
        address: data.address,
        updateAt: new Date(),
      });
      return await this.getSupplierById(supplier.id);
    } catch (error) {
      throw new Error(`Gagal memperbarui supplier: ${error.message}`);
    }
  }

  static async deleteSupplier(id) {
    try {
      const supplier = await Supplier.findByPk(id);
      if (!supplier) {
        throw new Error("Supplier tidak ditemukan");
      }
      await supplier.destroy();
      return { success: true, message: "Supplier berhasil dihapus" };
    } catch (error) {
      throw new Error(`Gagal menghapus supplier: ${error.message}`);
    }
  }
  //count total supplier
  static async countSuppliers() {
    try {
      const count = await Supplier.count();
      return count;
    } catch (error) {
      throw new Error(`Gagal menghitung supplier: ${error.message}`);
    }
  }
}
export default SupplierService;
