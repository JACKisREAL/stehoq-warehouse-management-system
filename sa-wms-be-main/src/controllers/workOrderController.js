import db from "../models/index.js";
import OutboundService from "../services/outboundService.js";
import WorkOrderService from "../services/workOrderService.js";

const { Outbound, WorkOrder, Inbound } = db;

class WorkOrderController {
    // GET /api/work-orders - Get all work orders
    static async getAll(req, res, next) {
        try {
            const { page = 1, limit = 10, search = "", category, warehouseID, status } = req.query;

            const filters = {};
            if (category) filters.category = category;
            if (warehouseID) filters.warehouseID = warehouseID;
            if (status) filters.status = status;

            const result = await WorkOrderService.getAllWorkOrders(
                page,
                limit,
                search,
                filters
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

    // GET /api/work-orders/:id - Get work order by ID
    static async getById(req, res, next) {
        try {
            const workOrder = await WorkOrderService.getWorkOrderById(req.params.id);

            res.json({
                success: true,
                data: workOrder,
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

    // POST /api/work-orders - Create new work order
    static async create(req, res, next) {
        try {
            const { category, warehouseID, storageBinID, assetID, qty, remarks } = req.body;
            const createdBy = req.user.id; // Assuming user ID dari auth middleware

            const workOrder = await WorkOrderService.createWorkOrder(
                category,
                warehouseID,
                storageBinID,
                assetID,
                qty,
                remarks,
                createdBy
            );

            res.status(201).json({
                success: true,
                message: "Work order berhasil dibuat",
                data: workOrder,
            });
        } catch (error) {
            if (
                error.message.includes("harus diisi") ||
                error.message.includes("tidak ditemukan") ||
                error.message.includes("tidak sesuai")
            ) {
                return res.status(400).json({
                    success: false,
                    message: error.message,
                });
            }
            next(error);
        }
    }

    // PUT /api/work-orders/:id - Update work order
    static async update(req, res, next) {
        try {
            const workOrder = await WorkOrderService.updateWorkOrder(
                req.params.id,
                req.body
            );

            res.json({
                success: true,
                message: "Work order berhasil diupdate",
                data: workOrder,
            });
        } catch (error) {
            if (
                error.message.includes("tidak ditemukan") ||
                error.message.includes("tidak sesuai")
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

    // DELETE /api/work-orders/:id - Delete work order
    static async delete(req, res, next) {
        try {
            const result = await WorkOrderService.deleteWorkOrder(req.params.id);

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

    // GET /api/work-orders/category/:category - Get work orders by category (Inbound/Outbound)
    static async getByCategory(req, res, next) {
        try {
            const { category } = req.params;
            const { page = 1, limit = 10 } = req.query;

            const result = await WorkOrderService.getWorkOrdersByCategory(
                category,
                page,
                limit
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
            if (error.message.includes("Category")) {
                return res.status(400).json({
                    success: false,
                    message: error.message,
                });
            }
            next(error);
        }
    }

    // GET /api/work-orders/options/all - Get all work orders for dropdown options
    static async getAllOptions(req, res, next) {
        try {
            const { category } = req.query;

            const result = await WorkOrderService.getAllWorkOrdersOptions(category);

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/work-orders/print - Print work order labels
    static async printLabel(req, res, next) {
        try {
            const { woID } = req.body;
            
            const pdfBuffer = await WorkOrderService.printWorkOrderLabel(woID);

            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=labels-${woID}.pdf`);
            res.send(pdfBuffer);
        } catch (error) {
            if (error.message.includes("tidak ditemukan")) {
                return res.status(404).json({
                    success: false,
                    message: error.message
                });
            }
            next(error);
        }
    }

    // POST /api/work-orders/:id/scan - Scan label for Inbound/Outbound
    static async scanLabel(req, res, next) {
        try {
            const woID = req.params.id;
            const { labelCode } = req.body;
            const userID = req.user.id;

            const result = await WorkOrderService.scanWorkOrderLabel(woID, labelCode, userID);

            res.json({
                success: true,
                message: `Label berhasil di-scan`,
                data: result
            });
        } catch (error) {
            // Mapping known errors to 400 or 404
            if (
                error.message.includes("tidak ditemukan")
            ) {
                return res.status(404).json({
                    success: false,
                    message: error.message
                });
            }

            if (
                error.message.includes("tidak sesuai") ||
                error.message.includes("Duplikat") ||
                error.message.includes("melebihi") ||
                error.message.includes("tidak terdaftar") ||
                error.message.includes("bukan milik") ||
                error.message.includes("belum pernah") ||
                error.message.includes("FIFO")
            ) {
                return res.status(400).json({
                    success: false,
                    message: error.message
                });
            }
            
            next(error);
        }
    }

    // GET /api/work-orders/:id/process - Get detail process of work order
    static async getProcess(req, res, next) {
        try {
            const woID = req.params.id;
            const result = await WorkOrderService.getWorkOrderProcess(woID);

            res.json({
                success: true,
                data: result
            });
        } catch (error) {
            if (error.message.includes("tidak ditemukan")) {
                return res.status(404).json({
                    success: false,
                    message: error.message
                });
            }
            next(error);
        }
    }

    ///////////////////////////////Outbound Process////////////////////////////////
    
    // CREATE Work Order Outbound /api/work-orders/outbound
    static async createWOOutbound(req, res, next) {
        try {
            const created = await OutboundService.createWOOutbound({
                ...req.body,
                createdBy: req.user.id,
            });
            res.status(201).json({
                success: true,
                message: "Work Order Outbound berhasil dibuat",
                data: created,
            });
        } catch (error) {
            next(error);
        }
    }

    // CREATE outbound (scan)  /api/work-orders/:id/outbound
    static async createOutbound(req, res, next) {
    try {
        const WOOutboundID = req.params.id;

        const data = {
            ...req.body,
            createdBy: req.user.id
        };

        const created = await OutboundService.createOutbound(
            data,
            WOOutboundID
        );

        res.status(201).json({
            success: true,
            message: "Outbound berhasil dibuat",
            data: created,
        });
    } catch (error) {
        next(error);
    }
}

    // GET detail WO outbound (history + suggestion)
    static async getOutboundDetailByWorkOrder(req, res, next) {
        try {
            const detail = await OutboundService.getOutboundDetailByWorkOrder(
                req.params.id
            );

            res.status(200).json({
                success: true,
                data: detail,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default WorkOrderController;
