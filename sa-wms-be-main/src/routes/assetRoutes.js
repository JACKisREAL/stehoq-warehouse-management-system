import express from "express";
import AuthMiddleware from "../middleware/auth.js";
import AssetValidations from "../validations/assetValidations.js"; // Pastikan path benar
import AssetController from "../controllers/assetController.js"; // Pastikan path benar
const router = express.Router();

// Semua route memerlukan autentikasi
router.use(AuthMiddleware.authenticate);

router.post(
  "/",
  AssetValidations.validateAsset(),
  AssetValidations.handleValidationErrors(),
  AssetController.createAsset,
); //Create Asset
router.get("/", AssetController.getAll); // Get All Assets
router.get("/options", AssetController.getAllOptions); // Get All Assets name & id for filter options
router.get("/:id", AssetController.getById); // Get Asset by ID
router.put(
  "/:id",
  AssetValidations.validateAsset(),
  AssetValidations.handleValidationErrors(),
  AssetController.update,
); // Update Asset
router.delete("/:id", AssetController.delete); // Delete Asset

export default router;
