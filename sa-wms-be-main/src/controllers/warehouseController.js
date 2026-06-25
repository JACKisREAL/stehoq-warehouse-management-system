import WarehouseService from "../services/warehouseService.js";

class WarehouseController {
  // GET /api/warehouses - Get all warehouses
  static async getAll(req, res, next) {
    try {
      const { page = 1, limit = 10, search = "" } = req.query;

      const result = await WarehouseService.getAllWarehouses(
        page,
        limit,
        search,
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

  // GET /api/warehouses/:id - Get warehouse by ID
  static async getById(req, res, next) {
    try {
      const warehouse = await WarehouseService.getWarehouseById(req.params.id);

      res.json({
        success: true,
        data: warehouse,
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

  // POST /api/warehouses - Create new warehouse
  static async create(req, res, next) {
    try {
      const { warehouseName, remarks, warehousesLocation } = req.body;

      const warehouse = await WarehouseService.createWarehouse(
        warehouseName,
        remarks,
        warehousesLocation,
      );

      res.status(201).json({
        success: true,
        message: "Gudang berhasil ditambahkan",
        data: warehouse,
      });
    } catch (error) {
      if (
        error.message.includes("harus diisi") ||
        error.message.includes("kosong")
      ) {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  // PUT /api/warehouses/:id - Update warehouse
  static async update(req, res, next) {
    try {
      const warehouse = await WarehouseService.updateWarehouse(
        req.params.id,
        req.body,
      );

      res.json({
        success: true,
        message: "Gudang berhasil diupdate",
        data: warehouse,
      });
    } catch (error) {
      if (
        error.message.includes("tidak ditemukan") ||
        error.message.includes("kosong")
      ) {
        return res
          .status(error.message.includes("tidak ditemukan") ? 404 : 400)
          .json({
            success: false,
            message: error.message,
          });
      }
      next(error);
    }
  }

  // DELETE /api/warehouses/:id - Delete warehouse
  static async delete(req, res, next) {
    try {
      const result = await WarehouseService.deleteWarehouse(req.params.id);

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

  // GET /api/warehouses/options - Get all warehouses name & id for filter options
  static async getAllWarehousesOptions(req, res, next) {
    try {
      const result = await WarehouseService.getAllWarehousesOptions();

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default WarehouseController;
