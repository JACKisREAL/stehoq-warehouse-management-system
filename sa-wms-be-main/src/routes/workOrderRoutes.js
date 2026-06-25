import express from "express";
import WorkOrderController from "../controllers/workOrderController.js";
import AuthMiddleware from "../middleware/auth.js";
import WorkOrderValidations from "../validations/workOrderValidations.js";
import OutboundValidations from "../validations/outboundValidations.js";
import OutboundService from "../services/outboundService.js";

const router = express.Router();

// Semua route memerlukan autentikasi
router.use(AuthMiddleware.authenticate);

// GET /api/work-orders - Get all work orders
router.get("/", WorkOrderController.getAll);

// GET /api/work-orders/options/all - Get all work orders for dropdown options
router.get("/options/all", WorkOrderController.getAllOptions);

// GET /api/work-orders/category/:category - Get work orders by category
router.get(
    "/category/:category",
    WorkOrderValidations.validateCategory(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.getByCategory
);

// POST /api/work-orders/print - Print work order labels
router.post(
    "/print",
    WorkOrderValidations.validatePrintLabel(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.printLabel
);

// POST /api/work-orders/:id/scan - Scan label for Inbound/Outbound
router.post(
    "/:id/scan",
    WorkOrderValidations.validateScanLabel(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.scanLabel
);

// GET /api/work-orders/:id - Get work order by ID
router.get(
    "/:id",
    WorkOrderValidations.validateWorkOrderId(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.getById
);

// GET /api/work-orders/:id/process - Get detail process
router.get(
    "/:id/process",
    WorkOrderValidations.validateWorkOrderId(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.getProcess
);

// POST /api/work-orders - Create new work order
router.post(
    "/",
    WorkOrderValidations.validateWorkOrder(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.create
);

// PUT /api/work-orders/:id - Update work order
router.put(
    "/:id",
    WorkOrderValidations.validateWorkOrderId(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderValidations.validateWorkOrder(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.update
);

// DELETE /api/work-orders/:id - Delete work order
router.delete(
    "/:id",
    WorkOrderValidations.validateWorkOrderId(),
    WorkOrderValidations.handleValidationErrors(),
    WorkOrderController.delete
);

///////////////////////////////////////////OUTBOUND//////////////////////////////////////////////

// Detail outbound by Work Order (UUID atau workOrderNumber)
// GET /api/work-orders/:id/outbound -> { workOrder, outboundHistory, inboundSuggestions }
router.get("/:id/outbound", WorkOrderController.getOutboundDetailByWorkOrder);

// Create Work Order Outbound
// POST /api/outbound/workorder
router.post(
    "/outbound/create",
    OutboundValidations.validateCreateWOOutbound(),
    OutboundValidations.handleValidationErrors(),
    WorkOrderController.createWOOutbound
);

// CRUD Outbound (scan record)
// POST /api/outbound  body: { labelCode}
router.post(
    "/:id/scan",
    OutboundValidations.validateScanOutbound(),
    OutboundValidations.handleValidationErrors(),
    WorkOrderController.createOutbound
);


////////////////////////////////////////////END OUTBOUND////////////////////////////////////////////

export default router;
