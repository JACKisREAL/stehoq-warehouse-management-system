import db from "../models/index.js";

const { WorkOrderProcess, WorkOrder, Warehouse, StorageBin, Asset, Supplier, User } = db;
const { Op } = db.Sequelize;

class ReportService {
    static normalizeDateRange(startDate, endDate) {
        let normalizedStart = null;
        let normalizedEnd = null;

        if (startDate) {
            normalizedStart = new Date(startDate);
            normalizedStart.setHours(0, 0, 0, 0);
        }

        if (endDate) {
            normalizedEnd = new Date(endDate);
            normalizedEnd.setHours(23, 59, 59, 999);
        }

        if (normalizedStart && Number.isNaN(normalizedStart.getTime())) {
            throw new Error("startDate tidak valid");
        }

        if (normalizedEnd && Number.isNaN(normalizedEnd.getTime())) {
            throw new Error("endDate tidak valid");
        }

        if (normalizedStart && normalizedEnd && normalizedStart > normalizedEnd) {
            throw new Error("startDate tidak boleh lebih besar dari endDate");
        }

        return { normalizedStart, normalizedEnd };
    }

    static isInDateRange(dateValue, startDate, endDate) {
        if (!dateValue) {
            return false;
        }

        const date = new Date(dateValue);
        if (Number.isNaN(date.getTime())) {
            return false;
        }

        if (startDate && date < startDate) {
            return false;
        }

        if (endDate && date > endDate) {
            return false;
        }

        return true;
    }

    static mapProcessToTransactions(process) {
        const transactions = [];

        if (process.scannedAt && process.workOrder) {
            transactions.push({
                transactionType: "Inbound",
                transactionAt: process.scannedAt,
                transactionUser: process.scanner?.userName ?? null,
                transactionUserId: process.scannedBy ?? null,
                workOrderId: process.workOrder.id,
                workOrderNumber: process.workOrder.workOrderNumber,
                category: process.workOrder.category,
                warehouseID: process.workOrder.warehouseID,
                warehouseName: process.workOrder.warehouse?.warehouseName ?? null,
                storageBinID: process.workOrder.storageBinID,
                storageBinAddress: process.workOrder.storageBin?.storageBinAddress ?? null,
                assetID: process.assetID,
                assetName: process.asset?.assetName ?? null,
                supplierName: process.asset?.supplier?.supplierName ?? null,
                remarks: process.workOrder.remarks ?? null,
                labelCode: process.labelCode,
                scannedBy: process.scanner?.userName ?? null,
                scannedById: process.scannedBy ?? null,
                delta: 1,
            });
        }

        if (process.outboundScannedAt && process.outboundWorkOrder) {
            transactions.push({
                transactionType: "Outbound",
                transactionAt: process.outboundScannedAt,
                transactionUser: process.outboundScanner?.userName ?? null,
                transactionUserId: process.outboundScannedBy ?? null,
                workOrderId: process.outboundWorkOrder.id,
                workOrderNumber: process.outboundWorkOrder.workOrderNumber,
                category: process.outboundWorkOrder.category,
                warehouseID: process.outboundWorkOrder.warehouseID,
                warehouseName: process.outboundWorkOrder.warehouse?.warehouseName ?? null,
                storageBinID: process.outboundWorkOrder.storageBinID,
                storageBinAddress: process.outboundWorkOrder.storageBin?.storageBinAddress ?? null,
                assetID: process.assetID,
                assetName: process.asset?.assetName ?? null,
                supplierName: process.asset?.supplier?.supplierName ?? null,
                remarks: process.outboundWorkOrder.remarks ?? null,
                labelCode: process.labelCode,
                scannedBy: process.outboundScanner?.userName ?? null,
                scannedById: process.outboundScannedBy ?? null,
                delta: -1,
            });
        }

        return transactions;
    }

    static buildStockKey(transaction) {
        return [
            transaction.assetID ?? "unknown-asset",
            transaction.warehouseID ?? "unknown-warehouse",
            transaction.storageBinID ?? "unknown-storage-bin",
        ].join(":");
    }

    static formatTransactionRow(transaction, updatedStock) {
        return {
            workOrderNumber: transaction.workOrderNumber,
            category: transaction.category,
            warehouseID: transaction.warehouseID,
            warehouseName: transaction.warehouseName,
            storageBinID: transaction.storageBinID,
            storageBinAddress: transaction.storageBinAddress,
            assetID: transaction.assetID,
            assetName: transaction.assetName,
            supplierName: transaction.supplierName,
            remarks: transaction.remarks,
            labelCode: transaction.labelCode,
            scannedAt: transaction.transactionAt,
            scannedBy: transaction.scannedBy,
            updatedStock,
            transactionType: transaction.transactionType,
        };
    }

    static async getTransactionReport(filters = {}) {
        const { startDate, endDate, warehouseID, storageBinID } = filters;
        const { normalizedStart, normalizedEnd } = this.normalizeDateRange(startDate, endDate);

        if (storageBinID && !warehouseID) {
            throw new Error("warehouseID wajib diisi jika menggunakan storageBinID");
        }

        const include = [
            {
                model: WorkOrder,
                as: "workOrder",
                attributes: ["id", "workOrderNumber", "category", "warehouseID", "storageBinID", "remarks"],
                include: [
                    {
                        model: Warehouse,
                        as: "warehouse",
                        attributes: ["id", "warehouseName", "warehouseNumber"],
                    },
                    {
                        model: StorageBin,
                        as: "storageBin",
                        attributes: ["id", "storageBinAddress", "category"],
                    },
                ],
            },
            {
                model: WorkOrder,
                as: "outboundWorkOrder",
                attributes: ["id", "workOrderNumber", "category", "warehouseID", "storageBinID", "remarks"],
                include: [
                    {
                        model: Warehouse,
                        as: "warehouse",
                        attributes: ["id", "warehouseName", "warehouseNumber"],
                    },
                    {
                        model: StorageBin,
                        as: "storageBin",
                        attributes: ["id", "storageBinAddress", "category"],
                    },
                ],
            },
            {
                model: Asset,
                as: "asset",
                attributes: ["id", "assetNumber", "assetName"],
                include: [
                    {
                        model: Supplier,
                        as: "supplier",
                        attributes: ["id", "supplierName"],
                        required: false,
                    },
                ],
            },
            {
                model: User,
                as: "scanner",
                attributes: ["id", "userNumber", "userName"],
                required: false,
            },
            {
                model: User,
                as: "outboundScanner",
                attributes: ["id", "userNumber", "userName"],
                required: false,
            },
        ];

        const processes = await WorkOrderProcess.findAll({
            include,
            order: [
                ["scannedAt", "ASC"],
                ["outboundScannedAt", "ASC"],
                ["createdAt", "ASC"],
            ],
        });

        const allTransactions = processes.flatMap((process) => this.mapProcessToTransactions(process));
        allTransactions.sort((a, b) => new Date(a.transactionAt) - new Date(b.transactionAt));

        const stockByKey = new Map();
        const rows = [];

        for (const transaction of allTransactions) {
            const key = this.buildStockKey(transaction);
            const currentStock = stockByKey.get(key) ?? 0;
            const updatedStock = currentStock + transaction.delta;
            stockByKey.set(key, updatedStock);

            const dateMatch = this.isInDateRange(transaction.transactionAt, normalizedStart, normalizedEnd);
            const warehouseMatch = !warehouseID || transaction.warehouseID === warehouseID;
            const storageBinMatch = !storageBinID || transaction.storageBinID === storageBinID;

            if (dateMatch || (!startDate && !endDate)) {
                if (warehouseMatch && storageBinMatch) {
                    rows.push(this.formatTransactionRow(transaction, updatedStock));
                }
            }
        }

        return rows;
    }

    static toCsv(rows) {
        const headers = [
            "Work Order Number",
            "WO Category",
            "Warehouse Name",
            "Storage Bin Address Number",
            "Asset Name",
            "Supplier Name",
            "Remarks",
            "Label Code",
            "Scanned At",
            "Scanned By",
            "Updated Stock",
            "Transaction Type",
        ];

        const escapeCsv = (value) => {
            const normalized = value ?? "";
            const stringValue = String(normalized).replace(/"/g, '""');
            return `"${stringValue}"`;
        };

        const lines = [
            headers.map(escapeCsv).join(","),
            ...rows.map((row) =>
                [
                    row.workOrderNumber,
                    row.category,
                    row.warehouseName,
                    row.storageBinAddress,
                    row.assetName,
                    row.supplierName,
                    row.remarks,
                    row.labelCode,
                    row.scannedAt,
                    row.scannedBy,
                    row.updatedStock,
                    row.transactionType,
                ].map(escapeCsv).join(",")
            ),
        ];

        return lines.join("\n");
    }
}

export default ReportService;
