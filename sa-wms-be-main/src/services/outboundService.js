import db from "../models/index.js";
import WorkOrderService from "./workOrderService.js";

const { WorkOrder, Warehouse, Asset, StorageBin, User, WorkOrderProcess } = db;
const { Op } = db.Sequelize;

class OutboundService {
    static async generateWOOutboundNumber() {
        try {
            const count = await WorkOrder.count({
                where: { category: "Outbound" },
            });

            const nextNumber = count + 1;
            return `WO_OUT_${String(nextNumber).padStart(2, "0")}`;
        } catch (error) {
            throw new Error(`Gagal Generate Nomor Work Order: ${error.message}`);
        }
    }

    static async resolveUserId(userIdentifier) {
        if (!userIdentifier) {
            throw new Error("User scan tidak ditemukan");
        }

        const user = await User.findOne({
            where: {
                [Op.or]: [{ id: userIdentifier }, { userNumber: userIdentifier }],
            },
        });

        if (!user) {
            throw new Error("User scan tidak ditemukan");
        }

        return user.id;
    }

    static async createWOOutbound(data) {
        try {
            const { warehouseID, storageBinID, assetID, qty, remarks, createdBy } = data;

            return await WorkOrderService.createWorkOrder(
                "Outbound",
                warehouseID,
                storageBinID,
                assetID,
                qty,
                remarks,
                createdBy
            );
        } catch (error) {
            throw new Error(`Gagal membuat work order outbound: ${error.message}`);
        }
    }

    static async getOutboundDetailByWorkOrder(WOOutboundID) {
        try {
            const workOrder = await WorkOrder.findOne({
                where: {
                    [Op.or]: [{ id: WOOutboundID }, { workOrderNumber: WOOutboundID }],
                    category: "Outbound",
                },
                include: [
                    {
                        model: Warehouse,
                        as: "warehouse",
                        attributes: ["id", "warehouseNumber", "warehouseName"],
                    },
                    {
                        model: StorageBin,
                        as: "storageBin",
                        attributes: ["id", "storageBinAddress", "category"],
                    },
                    {
                        model: Asset,
                        as: "asset",
                        attributes: ["id", "assetNumber", "assetName", "category"],
                    },
                    {
                        model: User,
                        as: "creator",
                        attributes: ["id", "userNumber", "userName"],
                    },
                ],
            });

            if (!workOrder) {
                throw new Error("Work Order Outbound tidak ditemukan");
            }

            const outboundHistory = await WorkOrderProcess.findAll({
                where: { outboundWorkOrderID: workOrder.id },
                include: [
                    {
                        model: User,
                        as: "scanner",
                        attributes: ["id", "userNumber", "userName"],
                    },
                    {
                        model: User,
                        as: "outboundScanner",
                        attributes: ["id", "userNumber", "userName"],
                    },
                    {
                        model: WorkOrder,
                        as: "workOrder",
                        attributes: ["id", "workOrderNumber", "category", "status"],
                    },
                ],
                order: [["outboundScannedAt", "ASC"]],
            });

            const neededQty = Math.max(workOrder.qty - outboundHistory.length, 0);
            const inboundSuggestions = await WorkOrderProcess.findAll({
                where: {
                    assetID: workOrder.assetID,
                    scannedAt: { [Op.not]: null },
                    outboundScannedAt: null,
                },
                include: [
                    {
                        model: User,
                        as: "scanner",
                        attributes: ["id", "userNumber", "userName"],
                    },
                    {
                        model: WorkOrder,
                        as: "workOrder",
                        attributes: ["id", "workOrderNumber", "category", "status"],
                    },
                ],
                order: [["scannedAt", "ASC"]],
                ...(neededQty > 0 ? { limit: neededQty } : {}),
            });

            return {
                workOrder,
                outboundHistory,
                inboundSuggestions,
            };
        } catch (error) {
            throw new Error(`Gagal mengambil detail outbound: ${error.message}`);
        }
    }

    static async createOutbound(data, WOOutboundID) {
        try {
            const { labelCode, createdBy } = data;

            if (!labelCode) {
                throw new Error("labelCode wajib diisi");
            }

            if (!WOOutboundID) {
                throw new Error("WOOutboundID (UUID atau workOrderNumber) wajib diisi");
            }

            const workOrder = await WorkOrder.findOne({
                where: {
                    [Op.or]: [{ id: WOOutboundID }, { workOrderNumber: WOOutboundID }],
                    category: "Outbound",
                },
            });

            if (!workOrder) {
                throw new Error("Work Order Outbound tidak ditemukan");
            }

            const userId = await this.resolveUserId(createdBy);

            const result = await WorkOrderService.scanWorkOrderLabel(
                workOrder.id,
                labelCode,
                userId
            );

            const processRecord = await WorkOrderProcess.findOne({
                where: {
                    outboundWorkOrderID: workOrder.id,
                    labelCode,
                },
                include: [
                    {
                        model: User,
                        as: "scanner",
                        attributes: ["id", "userNumber", "userName"],
                    },
                    {
                        model: User,
                        as: "outboundScanner",
                        attributes: ["id", "userNumber", "userName"],
                    },
                    {
                        model: WorkOrder,
                        as: "workOrder",
                        attributes: ["id", "workOrderNumber", "category", "status"],
                    },
                    {
                        model: WorkOrder,
                        as: "outboundWorkOrder",
                        attributes: ["id", "workOrderNumber", "category", "status"],
                    },
                ],
            });

            return {
                ...result,
                process: processRecord,
            };
        } catch (error) {
            throw new Error(`Gagal melakukan scan outbound: ${error.message}`);
        }
    }

    static async getOutboundById(id) {
        return WorkOrderProcess.findByPk(id, {
            include: [
                {
                    model: WorkOrder,
                    as: "workOrder",
                    attributes: ["id", "workOrderNumber", "status", "category"],
                },
                {
                    model: WorkOrder,
                    as: "outboundWorkOrder",
                    attributes: ["id", "workOrderNumber", "status", "category"],
                },
                {
                    model: User,
                    as: "scanner",
                    attributes: ["id", "userNumber", "userName"],
                },
                {
                    model: User,
                    as: "outboundScanner",
                    attributes: ["id", "userNumber", "userName"],
                },
            ],
        });
    }

    static async getAllOutbound() {
        return WorkOrder.findAll({
            where: { category: "Outbound" },
            include: [
                {
                    model: Warehouse,
                    as: "warehouse",
                    attributes: ["id", "warehouseNumber", "warehouseName"],
                },
                {
                    model: StorageBin,
                    as: "storageBin",
                    attributes: ["id", "storageBinAddress", "category"],
                },
                {
                    model: Asset,
                    as: "asset",
                    attributes: ["id", "assetNumber", "assetName", "category"],
                },
                {
                    model: User,
                    as: "creator",
                    attributes: ["id", "userNumber", "userName"],
                },
            ],
            order: [["createdAt", "DESC"]],
        });
    }
}

export default OutboundService;
