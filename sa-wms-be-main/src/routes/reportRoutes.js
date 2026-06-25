import express from "express";
import AuthMiddleware from "../middleware/auth.js";
import ReportController from "../controllers/reportController.js";

const router = express.Router();

router.use(AuthMiddleware.authenticate);

router.get("/transactions", ReportController.getTransactionReport);
router.get("/transactions/download", ReportController.downloadTransactionReport);

export default router;
