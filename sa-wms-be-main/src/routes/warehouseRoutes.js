import express from "express";
import WarehouseController from "../controllers/warehouseController.js";
import AuthMiddleware from "../middleware/auth.js";
import WarehouseValidations from "../validations/warehouseValidations.js";

const router = express.Router();

// Semua route memerlukan autentikasi
router.use(AuthMiddleware.authenticate);

// GET /api/warehouses - Get all warehouses
router.get("/", WarehouseController.getAll);

// GET /api/warehouses/options - Get all warehouses name & id for filter options
router.get("/options", WarehouseController.getAllWarehousesOptions);

// GET /api/warehouses/:id - Get warehouse by ID
router.get("/:id", WarehouseController.getById);

// POST /api/warehouses - Create new warehouse
router.post(
  "/",
  WarehouseValidations.validateWarehouse(),
  WarehouseValidations.handleValidationErrors(),
  WarehouseController.create,
);

// PUT /api/warehouses/:id - Update warehouse
router.put(
  "/:id",
  WarehouseValidations.validateWarehouse(),
  WarehouseValidations.handleValidationErrors(),
  WarehouseController.update,
);

// DELETE /api/warehouses/:id - Delete warehouse
router.delete("/:id", WarehouseController.delete);

export default router;
