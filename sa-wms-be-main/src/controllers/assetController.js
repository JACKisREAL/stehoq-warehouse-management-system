import db from "../models/index.js";
import AssetService from "../services/assetService.js";

const { Asset } = db;
class AssetController {
  // Create asset baru
  static async createAsset(req, res, next) {
    try {
      const { assetName, category, price, remarks, supplierID } = req.body;

      const asset = await AssetService.createAsset({
        assetName,
        category,
        price,
        remarks,
        supplierID: supplierID || null,
      });

      res.status(201).json({
        success: true,
        message: "Asset berhasil dibuat",
        data: asset,
      });
    } catch (error) {
      next(error);
    }
  }
  // GET ALL
  static async getAll(req, res, next) {
    try {
      const { page = 1, limit = 10, search = "", category = "" } = req.query;

      const assets = await AssetService.getAllAssets(
        page,
        limit,
        search,
        category,
      );

      res.status(200).json({
        success: true,
        data: assets.rows,
        pagination: {
          total: assets.total,
          page: assets.page,
          totalPages: assets.totalPages,
        },
      });
    } catch (error) {
      if (error.message.includes("tidak ditemukan")) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  // GET BY ID
  static async getById(req, res, next) {
    try {
      const asset = await AssetService.getAssetById(req.params.id);
      res.status(200).json({
        success: true,
        data: asset,
      });
    } catch (error) {
      if (error.message.includes("tidak ditemukan")) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  // UPDATE
  static async update(req, res, next) {
    try {
      // Gunakan logika yang sama untuk supplierID di update
      const updateData = {
        ...req.body,
        supplierID: req.body.supplierID || null,
        updateAt: new Date(),
      };

      const updatedAsset = await AssetService.updateAsset(
        req.params.id,
        updateData,
      );
      res.status(200).json({
        success: true,
        message: "Asset berhasil diperbarui",
        data: updatedAsset,
      });
    } catch (error) {
      if (error.message.includes("tidak ditemukan")) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      if (
        error.message.includes("sudah terkait") ||
        error.message.includes("sudah ada")
      ) {
        return res.status(409).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  // DELETE
  static async delete(req, res, next) {
    try {
      const deleted = await AssetService.deleteAsset(req.params.id);
      res.status(200).json({
        success: true,
        message: "Asset berhasil dihapus",
        data: deleted,
      });
    } catch (error) {
      if (error.message.includes("tidak ditemukan")) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  // GET /api/assets/options - Get all assets name & id for filter options
  static async getAllOptions(req, res, next) {
    try {
      const { category, unallocated } = req.query;
      const isUnallocated = unallocated === 'true';

      const result = await AssetService.getAllOptions(category, isUnallocated);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}
export default AssetController;
