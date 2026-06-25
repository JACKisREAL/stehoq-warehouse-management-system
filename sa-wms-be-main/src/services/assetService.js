// services/assetService.js
import db from "../models/index.js";
import Helpers from "../utils/helpers.js";
const { Asset, Supplier } = db;

class AssetService {
  static async generateAssetNumber() {
    try {
      // Count semua asset yang sudah ada
      const count = await Asset.count();

      // Generate nomor berikutnya dengan format AST_XX (padding dengan 0)
      const nextNumber = count + 1;
      const assetNumber = `AST_${String(nextNumber).padStart(2, "0")}`;

      return assetNumber;
    } catch (error) {
      throw new Error(`Gagal generate nomor asset: ${error.message}`);
    }
  }

  static async createAsset(data) {
    try {
      const supplier = await db.Supplier.findByPk(data.supplierID);
      if (data.supplierID && !supplier) {
        throw new Error("Supplier tidak ditemukan");
      }

      const assetNumber = await this.generateAssetNumber();

      const asset = await Asset.create({
        assetNumber: assetNumber,
        ...data,
      });
      return await this.getAssetById(asset.id); // Return asset lengkap dengan relasi supplier
    } catch (error) {
      throw new Error(`Gagal membuat asset: ${error.message}`);
    }
  }

  static async getAllAssets(page = 1, limit = 10, search = "", category = "") {
    try {
      const offset = (page - 1) * limit;
      let where = {};

      if (search) {
        where = {
          [db.Sequelize.Op.or]: [
            { assetNumber: { [db.Sequelize.Op.iLike]: `%${search}%` } },
            { assetName: { [db.Sequelize.Op.iLike]: `%${search}%` } },
          ],
        };
      }

      if (category) {
        where = {
          ...where,
          category: category,
        };
      }

      const { count, rows } = await Asset.findAndCountAll({
        where,
        include: [
          {
            model: Supplier,
            as: "supplier",
          },
        ],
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
      throw new Error(`Gagal mengambil data asset: ${error.message}`);
    }
  }

  static async getAssetById(id) {
    try {
      const asset = await Asset.findByPk(id, {
        include: [{ model: Supplier, as: "supplier" }],
      });
      if (!asset) {
        throw new Error("Asset tidak ditemukan");
      }
      return asset;
    } catch (error) {
      throw new Error(`Gagal mengambil asset: ${error.message}`);
    }
  }

  static async updateAsset(id, data) {
    try {
      const asset = await Asset.findByPk(id);
      if (!asset) {
        throw new Error("Asset tidak ditemukan");
      }

      if (data.supplierID) {
        const supplier = await Supplier.findByPk(data.supplierID);
        if (!supplier) {
          throw new Error("Supplier tidak ditemukan");
        }


      }

      await asset.update(data);
      return await this.getAssetById(asset.id); // return dengan relasi supplier
    } catch (error) {
      throw new Error(`Gagal memperbarui asset: ${error.message}`);
    }
  }

  static async deleteAsset(id) {
    try {
      const asset = await Asset.findByPk(id);
      if (!asset) {
        throw new Error("Asset tidak ditemukan");
      }
      await asset.destroy();
      return { success: true, message: "Asset berhasil dihapus" };
    } catch (error) {
      throw new Error(`Gagal menghapus asset: ${error.message}`);
    }
  }
  //count total asset
  static async countAssets() {
    try {
      const count = await Asset.count();
      return count;
    } catch (error) {
      throw new Error(`Gagal menghitung asset: ${error.message}`);
    }
  }

  // get all asset name & id for filter options
  static async getAllOptions(category = "", unallocated = false) {
    try {
      let where = {};
      let include = [];

      if (category) {
        where.category = category;
      }

      if (unallocated) {
        include.push({
          model: db.StorageBin,
          as: "storageBin",
          required: false,
          attributes: []
        });
        where['$storageBin.id$'] = null;
      }

      const options = await Asset.findAll({
        where,
        include,
        attributes: ["id", "assetName", "category"],
      });
      return options;
    } catch (error) {
      throw new Error(`Gagal mengambil data asset: ${error.message}`);
    }
  }
}

export default AssetService;
