import db from "../models/index.js";
import StorageBinService from "../services/storageBinService.js";

const { StorageBin } = db;

class StorageBinController {
  // GET /api/storage-bins - Get all storage bins
  static async getAll(req, res, next) {
    try {
      const {
        page = 1,
        limit = 10,
        search = "",
        warehouse_id = "",
        category = "",
      } = req.query;

      const result = await StorageBinService.getAllStorageBins(
        page,
        limit,
        search,
        warehouse_id,
        category,
      );

      res.json({
        success: true,
        data: result.rows,
        pagination: {
          total: result.total,
          page: result.page,
          totalPages: result.totalPages,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // GET /api/storage-bins/options - Get storage bins for filter options
  static async getAllOptions(req, res, next) {
    try {
      const { warehouseID } = req.query;

      const result = await StorageBinService.getAllOptions(warehouseID);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  // GET /api/storage-bins/:id - Get storage bin by ID
  static async getById(req, res, next) {
    try {
      const storageBin = await StorageBinService.getStorageBinById(
        req.params.id,
      );

      res.json({
        success: true,
        data: storageBin,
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

  // POST /api/storage-bins - Create new storage bin
  static async create(req, res, next) {
    try {
      const { warehouseID, category, assetAllocation, remarks } = req.body;

      const storageBin = await StorageBinService.createStorageBin({
        warehouseID,
        category,
        assetAllocation,
        remarks,
      });

      res.status(201).json({
        success: true,
        message: "Storage bin berhasil ditambahkan",
        data: storageBin,
      });
    } catch (error) {
      if (error.message.includes("tidak ditemukan")) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      if (
        error.message.includes("sudah ada") ||
        error.message.includes("sudah terkait") ||
        error.message.includes("tidak cocok")
      ) {
        return res.status(409).json({
          success: false,
          message: error.message,
        });
      }
      if (error.message.includes("sudah dialokasikan")) {
        return res.status(409).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  // PUT /api/storage-bins/:id - Update storage bin
  static async update(req, res, next) {
    try {
      const {
        warehouseID,
        storageBinAddress,
        category,
        assetAllocation,
        remarks,
      } = req.body;

      const storageBin = await StorageBinService.updateStorageBin(
        req.params.id,
        {
          warehouseID,
          storageBinAddress,
          category,
          assetAllocation,
          remarks: remarks !== undefined ? remarks : undefined,
        },
      );

      res.json({
        success: true,
        message: "Storage bin berhasil diupdate",
        data: storageBin,
      });
    } catch (error) {
      if (error.message.includes("tidak ditemukan")) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      if (
        error.message.includes("sudah ada") ||
        error.message.includes("sudah terkait") ||
        error.message.includes("tidak cocok") ||
        error.message.includes("sudah dialokasikan")
      ) {
        return res.status(409).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  // DELETE /api/storage-bins/:id - Delete storage bin
  static async delete(req, res, next) {
    try {
      const result = await StorageBinService.deleteStorageBin(req.params.id);

      res.json({
        success: true,
        message: result.message,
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

  // GET /api/warehouses/:warehouseID/storage-bins - Get all storage bins from specific warehouse
  static async getByWarehouse(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;

      const result = await StorageBinService.getStorageBinsByWarehouse(
        req.params.warehouseID,
        page,
        limit,
      );

      res.json({
        success: true,
        data: result.rows,
        pagination: {
          total: result.total,
          page: result.page,
          totalPages: result.totalPages,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

export default StorageBinController;
