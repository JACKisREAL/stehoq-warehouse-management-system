import db from "../models/index.js";
import Helpers from "../utils/helpers.js";
const { StorageBin, Warehouse, Asset } = db;

class StorageBinService {
  // Generate storageBinAddress otomatis dengan format WH_01_001
  static async generateStorageBinAddress(warehouseID) {
    try {
      // Get warehouse by ID
      const warehouse = await Warehouse.findByPk(warehouseID);
      if (!warehouse) {
        throw new Error("Gudang tidak ditemukan");
      }

      // Cari bin terakhir yang dibuat di gudang ini (berdasarkan storageBinAddress tertinggi)
      const lastBin = await StorageBin.findOne({
        where: { warehouseID },
        order: [['storageBinAddress', 'DESC']]
      });

      let nextNumber = 1;
      if (lastBin && lastBin.storageBinAddress) {
        const parts = lastBin.storageBinAddress.split('_');
        const lastPart = parts[parts.length - 1];
        if (!isNaN(parseInt(lastPart))) {
          nextNumber = parseInt(lastPart) + 1;
        } else {
          const count = await StorageBin.count({ where: { warehouseID } });
          nextNumber = count + 1;
        }
      }

      let isUnique = false;
      let storageBinAddress = "";
      
      // Pastikan alamat benar-benar unik
      while (!isUnique) {
        storageBinAddress = `${warehouse.warehouseNumber}_${String(nextNumber).padStart(3, "0")}`;
        const existing = await StorageBin.findOne({ where: { storageBinAddress } });
        if (!existing) {
          isUnique = true;
        } else {
          nextNumber++;
        }
      }

      return storageBinAddress;
    } catch (error) {
      throw new Error(`Gagal generate alamat storage bin: ${error.message}`);
    }
  }

  // Get all storage bins dengan pagination dan search
  static async getAllStorageBins(
    page = 1,
    limit = 10,
    search = "",
    warehouse_id = "",
    category = "",
  ) {
    try {
      const offset = (page - 1) * limit;
      let where = {};

      if (search) {
        where = {
          [db.Sequelize.Op.or]: [
            { storageBinAddress: { [db.Sequelize.Op.iLike]: `%${search}%` } },
            { category: { [db.Sequelize.Op.iLike]: `%${search}%` } },
          ],
        };
      }

      if (warehouse_id) {
        where = {
          ...where,
          warehouseID: warehouse_id,
        };
      }

      if (category) {
        where = {
          ...where,
          category: category,
        };
      }

      const { count, rows } = await StorageBin.findAndCountAll({
        where,
        include: [
          { model: Warehouse, as: "warehouse" },
          { model: Asset, as: "asset" },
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
      throw new Error(`Gagal mengambil data storage bin: ${error.message}`);
    }
  }

  // Get all storage bins for dropdown options (including Asset)
  static async getAllOptions(warehouseID = "") {
    try {
      let where = {};

      if (warehouseID) {
        where.warehouseID = warehouseID;
      }

      const options = await StorageBin.findAll({
        where,
        attributes: ["id", "storageBinAddress", "category", "warehouseID"],
        include: [
          {
            model: Asset,
            as: "asset",
            attributes: ["id", "assetName"],
          },
        ],
        order: [["storageBinAddress", "ASC"]],
      });

      return options;
    } catch (error) {
      throw new Error(`Gagal mengambil opsi storage bin: ${error.message}`);
    }
  }

  // Get storage bin by ID
  static async getStorageBinById(id) {
    try {
      const storageBin = await StorageBin.findByPk(id, {
        include: [
          { model: Warehouse, as: "warehouse" },
          { model: Asset, as: "asset" },
        ],
      });

      if (!storageBin) {
        throw new Error("Storage bin tidak ditemukan");
      }

      return storageBin;
    } catch (error) {
      throw new Error(`Gagal mengambil storage bin: ${error.message}`);
    }
  }

  // Create storage bin
  static async createStorageBin(data) {
    try {
      // Validasi warehouse exists
      const warehouse = await Warehouse.findByPk(data.warehouseID);
      if (!warehouse) {
        throw new Error("Gudang tidak ditemukan");
      }

      // Validasi asset exists
      const asset = await Asset.findByPk(data.assetAllocation);
      if (!asset) {
        throw new Error("Aset tidak ditemukan");
      }

      // Validasi: Asset tidak boleh sudah dialokasikan ke bin lain (one-to-one)
      const existingAllocation = await StorageBin.findOne({
        where: { assetAllocation: data.assetAllocation },
      });
      if (existingAllocation) {
        throw new Error(
          `Aset ini sudah dialokasikan ke storage bin: ${existingAllocation.storageBinAddress}`,
        );
      }

      // Validasi: Category harus cocok antara Asset dan StorageBin
      if (!Helpers.isCompatibleCategory(asset.category, data.category)) {
        throw new Error(
          `Kategori tidak cocok. Asset '${asset.assetName}' kategori '${asset.category}' harus disimpan di Storage Bin kategori '${asset.category}' juga.`,
        );
      }

      // Generate storageBinAddress otomatis
      const storageBinAddress = await this.generateStorageBinAddress(
        data.warehouseID,
      );

      const storageBin = await StorageBin.create({
        warehouseID: data.warehouseID,
        storageBinAddress,
        category: data.category,
        assetAllocation: data.assetAllocation,
        remarks: data.remarks,
      });

      return await this.getStorageBinById(storageBin.id);
    } catch (error) {
      throw new Error(`Gagal membuat storage bin: ${error.message}`);
    }
  }

  // Update storage bin
  static async updateStorageBin(id, data) {
    try {
      const storageBin = await StorageBin.findByPk(id);
      if (!storageBin) {
        throw new Error("Storage bin tidak ditemukan");
      }

      // Validasi warehouse jika diubah
      if (data.warehouseID && data.warehouseID !== storageBin.warehouseID) {
        const warehouse = await Warehouse.findByPk(data.warehouseID);
        if (!warehouse) {
          throw new Error("Gudang tidak ditemukan");
        }
      }

      // Validasi asset jika diubah
      if (
        data.assetAllocation &&
        data.assetAllocation !== storageBin.assetAllocation
      ) {
        const asset = await Asset.findByPk(data.assetAllocation);
        if (!asset) {
          throw new Error("Aset tidak ditemukan");
        }

        // Validasi: Asset tidak boleh sudah dialokasikan ke bin lain (one-to-one)
        const existingAllocation = await StorageBin.findOne({
          where: { assetAllocation: data.assetAllocation },
        });
        if (existingAllocation && existingAllocation.id !== id) {
          throw new Error(
            `Aset ini sudah dialokasikan ke storage bin: ${existingAllocation.storageBinAddress}`,
          );
        }

        // Validasi: Category harus cocok antara Asset dan StorageBin
        const categoryToCheck = data.category || storageBin.category;
        if (!Helpers.isCompatibleCategory(asset.category, categoryToCheck)) {
          throw new Error(
            `Kategori tidak cocok. Asset '${asset.assetName}' (${asset.category}) tidak bisa dialokasikan ke bin kategori ${categoryToCheck}.`,
          );
        }
      }

      // Validasi kategori jika diubah
      if (
        data.category &&
        data.category !== storageBin.category &&
        storageBin.assetAllocation
      ) {
        const asset = await Asset.findByPk(storageBin.assetAllocation);
        if (
          asset &&
          !Helpers.isCompatibleCategory(asset.category, data.category)
        ) {
          throw new Error(
            `Tidak bisa ubah kategori bin. Asset '${asset.assetName}' (${asset.category}) sudah dialokasikan. Hapus aset terlebih dahulu untuk ubah kategori.`,
          );
        }
      }

      // Hapus storageBinAddress dari data (tidak bisa diubah - auto-generated)
      delete data.storageBinAddress;

      // Regenerate storageBinAddress jika warehouse berubah
      if (data.warehouseID && data.warehouseID !== storageBin.warehouseID) {
        const newStorageBinAddress = await this.generateStorageBinAddress(
          data.warehouseID,
        );
        data.storageBinAddress = newStorageBinAddress;
      }

      await storageBin.update(data);
      return await this.getStorageBinById(storageBin.id);
    } catch (error) {
      throw new Error(`Gagal update storage bin: ${error.message}`);
    }
  }

  // Delete storage bin
  static async deleteStorageBin(id) {
    try {
      const storageBin = await StorageBin.findByPk(id);
      if (!storageBin) {
        throw new Error("Storage bin tidak ditemukan");
      }

      await storageBin.destroy();
      return { success: true, message: "Storage bin berhasil dihapus" };
    } catch (error) {
      throw new Error(`Gagal menghapus storage bin: ${error.message}`);
    }
  }

  // Get storage bins by warehouse ID
  static async getStorageBinsByWarehouse(warehouseID, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;

      const { count, rows } = await StorageBin.findAndCountAll({
        where: { warehouseID },
        include: [{ model: Asset, as: "asset" }],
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
      throw new Error(
        `Gagal mengambil storage bin warehouse: ${error.message}`,
      );
    }
  }
  //count total storage bins
  static async countStorageBins() {
    try {
      const count = await StorageBin.count();
      return count;
    } catch (error) {
      throw new Error(`Gagal menghitung storage bin: ${error.message}`);
    }
  }
}

export default StorageBinService;
