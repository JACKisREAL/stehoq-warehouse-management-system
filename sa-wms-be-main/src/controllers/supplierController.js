import db from "../models/index.js";
import SupplierService from "../services/supplierService.js";

const { Supplier } = db;
class SupplierController {
  // Create supplier baru
  static async createSupplier(req, res, next) {
    try {
      const { supplierName, supplierCategory, address } = req.body;
      const supplier = await SupplierService.createSupplier({
        supplierName,
        supplierCategory,
        address,
      });
      res.status(201).json({
        success: true,
        data: supplier,
      });
    } catch (error) {
      next(error);
    }
  }
  // GET ALL
  static async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search = "", category = "" } = req.query;
      const suppliers = await SupplierService.getAllSuppliers(
        page,
        limit,
        search,
        category,
      );
      res.status(200).json({
        success: true,
        data: suppliers.rows,
        pagination: {
          total: suppliers.total,
          page: suppliers.page,
          totalPages: suppliers.totalPages,
        },
      });
    } catch (error) {
      next(error);
    }
  }
  // GET BY ID
  static async getById(req, res, next) {
    try {
      const supplier = await SupplierService.getSupplierById(req.params.id);
      res.status(200).json({
        success: true,
        data: supplier,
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
      const updateData = {
        ...req.body,
        updateAt: new Date(),
      };
      const updatedSupplier = await SupplierService.updateSupplier(
        req.params.id,
        updateData,
      );
      res.status(200).json({
        success: true,
        data: updatedSupplier,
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
  // DELETE
  static async delete(req, res, next) {
    try {
      await SupplierService.deleteSupplier(req.params.id);
      res.status(200).json({
        success: true,
        message: "Supplier berhasil dihapus",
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
}
export default SupplierController;
