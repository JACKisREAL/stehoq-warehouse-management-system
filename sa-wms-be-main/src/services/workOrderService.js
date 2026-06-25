import db from "../models/index.js";

const { WorkOrder, Warehouse, StorageBin, Asset, User, Supplier, WorkOrderProcess } = db;

class WorkOrderService {
    // Generate workOrderNumber otomatis dengan format WO_IN_XX atau WO_OUT_XX
    static async generateWorkOrderNumber(category) {
        try {
            if (!category || !['Inbound', 'Outbound'].includes(category)) {
                throw new Error("Category harus Inbound atau Outbound");
            }

            const prefix = category === 'Inbound' ? 'WO_IN' : 'WO_OUT';

            // Count semua work order dengan category yang sama
            const count = await WorkOrder.count({
                where: { category }
            });

            // Generate nomor berikutnya dengan format WO_IN_XX atau WO_OUT_XX
            const nextNumber = count + 1;
            const workOrderNumber = `${prefix}_${String(nextNumber).padStart(2, "0")}`;

            return workOrderNumber;
        } catch (error) {
            throw new Error(`Gagal generate nomor work order: ${error.message}`);
        }
    }

    // Get all work orders dengan pagination dan search
    static async getAllWorkOrders(page = 1, limit = 10, search = "", filters = {}) {
        try {
            const offset = (page - 1) * limit;
            let where = {};

            if (search) {
                where = {
                    [db.Sequelize.Op.or]: [
                        { workOrderNumber: { [db.Sequelize.Op.iLike]: `%${search}%` } },
                        { '$warehouse.warehouseName$': { [db.Sequelize.Op.iLike]: `%${search}%` } },
                        { '$asset.assetName$': { [db.Sequelize.Op.iLike]: `%${search}%` } },
                    ],
                };
            }

            // Apply filters
            if (filters.category) {
                where.category = filters.category;
            }
            if (filters.warehouseID) {
                where.warehouseID = filters.warehouseID;
            }
            if (filters.status) {
                where.status = filters.status;
            }

            const { count, rows } = await WorkOrder.findAndCountAll({
                where,
                include: [
                    {
                        model: Warehouse,
                        as: 'warehouse',
                        attributes: ['id', 'warehouseNumber', 'warehouseName']
                    },
                    {
                        model: StorageBin,
                        as: 'storageBin',
                        attributes: ['id', 'storageBinAddress', 'category']
                    },
                    {
                        model: Asset,
                        as: 'asset',
                        attributes: ['id', 'assetNumber', 'assetName', 'category']
                    },
                    {
                        model: User,
                        as: 'creator',
                        attributes: ['id', 'userName', 'email']
                    }
                ],
                limit: parseInt(limit),
                offset: parseInt(offset),
                order: [["createdAt", "DESC"]],
                distinct: true,
                subQuery: false
            });

            return {
                rows,
                total: count,
                page: parseInt(page),
                totalPages: Math.ceil(count / limit),
            };
        } catch (error) {
            throw new Error(`Gagal mengambil data work order: ${error.message}`);
        }
    }

    // Get work order by ID dengan relations
    static async getWorkOrderById(id) {
        try {
            const workOrder = await WorkOrder.findByPk(id, {
                include: [
                    {
                        model: Warehouse,
                        as: 'warehouse',
                        attributes: ['id', 'warehouseNumber', 'warehouseName', 'warehousesLocation']
                    },
                    {
                        model: StorageBin,
                        as: 'storageBin',
                        attributes: ['id', 'storageBinAddress', 'category']
                    },
                    {
                        model: Asset,
                        as: 'asset',
                        attributes: ['id', 'assetNumber', 'assetName', 'category', 'price']
                    },
                    {
                        model: User,
                        as: 'creator',
                        attributes: ['id', 'userNumber', 'userName', 'email']
                    }
                ]
            });

            if (!workOrder) {
                throw new Error("Work order tidak ditemukan");
            }

            return workOrder;
        } catch (error) {
            throw new Error(`Gagal mengambil work order: ${error.message}`);
        }
    }

    // Validate storage bin belongs to warehouse
    static async validateStorageBinToWarehouse(warehouseID, storageBinID) {
        try {
            const storageBin = await StorageBin.findByPk(storageBinID);

            if (!storageBin) {
                throw new Error("Storage bin tidak ditemukan");
            }

            if (storageBin.warehouseID !== warehouseID) {
                throw new Error("Storage bin tidak sesuai dengan warehouse yang dipilih");
            }

            return storageBin;
        } catch (error) {
            throw error;
        }
    }

    // Validate asset belongs to storage bin
    static async validateAssetToStorageBin(storageBinID, assetID) {
        try {
            const storageBin = await StorageBin.findByPk(storageBinID);
            const asset = await Asset.findByPk(assetID);

            if (!asset) {
                throw new Error("Asset tidak ditemukan");
            }

            if (storageBin.assetAllocation !== assetID) {
                throw new Error("Asset tidak sesuai dengan storage bin yang dipilih");
            }

            return asset;
        } catch (error) {
            throw error;
        }
    }

    // Create work order
    static async createWorkOrder(category, warehouseID, storageBinID, assetID, qty, remarks, createdBy) {
        try {
            // Validasi input
            if (!category || !['Inbound', 'Outbound'].includes(category)) {
                throw new Error("Category harus Inbound atau Outbound");
            }

            if (!warehouseID) {
                throw new Error("Warehouse harus diisi");
            }

            if (!storageBinID) {
                throw new Error("Storage bin harus diisi");
            }

            if (!assetID) {
                throw new Error("Asset harus diisi");
            }

            if (!qty || qty < 1) {
                throw new Error("Qty harus diisi dan minimal 1");
            }

            if (!createdBy) {
                throw new Error("Created by harus diisi");
            }

            // Validate warehouse exists
            const warehouse = await Warehouse.findByPk(warehouseID);
            if (!warehouse) {
                throw new Error("Warehouse tidak ditemukan");
            }

            // Validate storage bin belongs to warehouse
            await this.validateStorageBinToWarehouse(warehouseID, storageBinID);

            // Validate asset belongs to storage bin
            await this.validateAssetToStorageBin(storageBinID, assetID);

            // Validate user exists
            const user = await User.findByPk(createdBy);
            if (!user) {
                throw new Error("User tidak ditemukan");
            }

            // Validasi ketersediaan stok untuk Outbound
            if (category === 'Outbound') {
                const availableStock = await WorkOrderProcess.count({
                    where: {
                        assetID: assetID,
                        scannedAt: { [db.Sequelize.Op.not]: null },
                        outboundScannedAt: null
                    }
                });

                if (availableStock < qty) {
                    throw new Error(`Stok fisik tidak mencukupi untuk Outbound. Tersedia: ${availableStock}, Diminta: ${qty}`);
                }
            }

            // Generate work order number
            const workOrderNumber = await this.generateWorkOrderNumber(category);

            // Create work order
            const workOrder = await WorkOrder.create({
                workOrderNumber,
                category,
                warehouseID,
                storageBinID,
                assetID,
                qty,
                remarks,
                status: 'To-Do',
                createdBy
            });

            // Return with relations
            return await this.getWorkOrderById(workOrder.id);
        } catch (error) {
            throw new Error(`Gagal membuat work order: ${error.message}`);
        }
    }

    // Update work order
    static async updateWorkOrder(id, data) {
        try {
            const workOrder = await WorkOrder.findByPk(id);
            if (!workOrder) {
                throw new Error("Work order tidak ditemukan");
            }

            // Validasi jika ada perubahan warehouse, storage bin, atau asset
            if (data.warehouseID && data.warehouseID !== workOrder.warehouseID) {
                const warehouse = await Warehouse.findByPk(data.warehouseID);
                if (!warehouse) {
                    throw new Error("Warehouse tidak ditemukan");
                }
            }

            if (data.storageBinID && data.storageBinID !== workOrder.storageBinID) {
                const warehouseID = data.warehouseID || workOrder.warehouseID;
                await this.validateStorageBinToWarehouse(warehouseID, data.storageBinID);
            }

            if (data.assetID && data.assetID !== workOrder.assetID) {
                const storageBinID = data.storageBinID || workOrder.storageBinID;
                await this.validateAssetToStorageBin(storageBinID, data.assetID);
            }

            // Update work order
            await workOrder.update(data);

            return await this.getWorkOrderById(workOrder.id);
        } catch (error) {
            throw new Error(`Gagal update work order: ${error.message}`);
        }
    }

    // Delete work order
    static async deleteWorkOrder(id) {
        try {
            const workOrder = await WorkOrder.findByPk(id);
            if (!workOrder) {
                throw new Error("Work order tidak ditemukan");
            }

            const workOrderNumber = workOrder.workOrderNumber;
            await workOrder.destroy();

            return {
                message: `Work order ${workOrderNumber} berhasil dihapus`
            };
        } catch (error) {
            throw new Error(`Gagal menghapus work order: ${error.message}`);
        }
    }

    // Get all work orders options (untuk dropdown)
    static async getAllWorkOrdersOptions(category = null) {
        try {
            let where = {};
            if (category) {
                where.category = category;
            }

            const workOrders = await WorkOrder.findAll({
                where,
                attributes: ['id', 'workOrderNumber', 'category', 'status'],
                order: [["createdAt", "DESC"]]
            });

            return workOrders;
        } catch (error) {
            throw new Error(`Gagal mengambil work order options: ${error.message}`);
        }
    }

    // Get work order by category (Inbound/Outbound)
    static async getWorkOrdersByCategory(category, page = 1, limit = 10) {
        try {
            if (!['Inbound', 'Outbound'].includes(category)) {
                throw new Error("Category harus Inbound atau Outbound");
            }

            return await this.getAllWorkOrders(page, limit, "", { category });
        } catch (error) {
            throw new Error(`Gagal mengambil work order: ${error.message}`);
        }
    }

    // Generate label for work order
    static async printWorkOrderLabel(woID) {
        try {
            const workOrder = await WorkOrder.findByPk(woID, {
                include: [
                    {
                        model: Asset,
                        as: 'asset',
                        include: [
                            { model: Supplier, as: 'supplier' }
                        ]
                    }
                ]
            });

            if (!workOrder) throw new Error("Work order tidak ditemukan");
            
            const asset = workOrder.asset;
            const supplierName = asset.supplier ? asset.supplier.supplierName : '';

            // Check how many labels have been generated for this asset
            const maxLabel = await WorkOrderProcess.findOne({
                where: { assetID: asset.id },
                order: [['labelCode', 'DESC']]
            });

            let currentCount = 0;
            if (maxLabel && maxLabel.labelCode) {
                // Parse the 6 digit counting number from AssetNumber_Counting6digit (e.g. AST_01_000001)
                const parts = maxLabel.labelCode.split('_');
                const lastPart = parts[parts.length - 1];
                if (!isNaN(parseInt(lastPart))) {
                    currentCount = parseInt(lastPart);
                }
            }

            // Check if labels are ALREADY generated for THIS work order.
            // If they are, just fetch them to reprint.
            let woProcesses = await WorkOrderProcess.findAll({
                where: { workOrderID: woID },
                order: [['labelCode', 'ASC']]
            });

            if (woProcesses.length === 0) {
                // Need to generate new labels
                const processesToCreate = [];
                for (let i = 0; i < workOrder.qty; i++) {
                    currentCount++;
                    const sequenceStr = String(currentCount).padStart(6, "0");
                    const labelCode = `${asset.assetNumber}_${sequenceStr}`;
                    processesToCreate.push({
                        workOrderID: woID,
                        assetID: asset.id,
                        labelCode: labelCode
                    });
                }
                
                woProcesses = await WorkOrderProcess.bulkCreate(processesToCreate);
            }

            // Prepare labels for PDF
            const labelsData = woProcesses.map(p => ({
                assetNumber: asset.assetNumber,
                labelCode: p.labelCode,
                assetName: asset.assetName,
                price: asset.price,
                supplierName: supplierName
            }));

            // Generate PDF
            const { default: PdfService } = await import("./pdfService.js");
            const pdfBuffer = await PdfService.generateLabelsPdf(labelsData);
            return pdfBuffer;

        } catch (error) {
            throw new Error(`Gagal print label work order: ${error.message}`);
        }
    }

    // Scan label for work order
    static async scanWorkOrderLabel(woID, labelCode, userID) {
        try {
            const wo = await WorkOrder.findByPk(woID);
            if (!wo) throw new Error("Work order tidak ditemukan");

            let processRecord = null;

            if (wo.category === 'Inbound') {
                // Check if label belongs to this WO
                processRecord = await WorkOrderProcess.findOne({
                    where: { workOrderID: woID, labelCode: labelCode }
                });
                if (!processRecord) throw new Error("Label tidak sesuai dengan Work Order Inbound ini");
                if (processRecord.scannedAt) throw new Error("Label sudah pernah di-scan (Duplikat)");

                // Update process record
                await processRecord.update({
                    scannedAt: new Date(),
                    scannedBy: userID
                });
            } else if (wo.category === 'Outbound') {
                // Check qty limits
                const currentScanned = await WorkOrderProcess.count({
                    where: { outboundWorkOrderID: woID, outboundScannedAt: { [db.Sequelize.Op.not]: null } }
                });
                if (currentScanned >= wo.qty) throw new Error("Tidak dapat melebihi jumlah qty Work Order");

                // Check label
                processRecord = await WorkOrderProcess.findOne({
                    where: { labelCode: labelCode }
                });
                
                if (!processRecord) throw new Error("Label tidak terdaftar di sistem");
                if (processRecord.assetID !== wo.assetID) throw new Error("Label bukan milik Asset pada Work Order ini");
                if (!processRecord.scannedAt) throw new Error("Label belum pernah melalui proses Inbound");
                if (processRecord.outboundScannedAt) throw new Error("Label sudah pernah di-scan Outbound (Duplikat)");

                // FIFO Validation
                const oldestInbound = await WorkOrderProcess.findOne({
                    where: {
                        assetID: wo.assetID,
                        scannedAt: { [db.Sequelize.Op.not]: null },
                        outboundScannedAt: null
                    },
                    order: [['scannedAt', 'ASC']]
                });

                if (oldestInbound && oldestInbound.labelCode !== labelCode) {
                    throw new Error(`Label tidak sesuai aturan FIFO. Silakan scan label ${oldestInbound.labelCode} terlebih dahulu.`);
                }

                // Update process record
                await processRecord.update({
                    outboundWorkOrderID: woID,
                    outboundScannedAt: new Date(),
                    outboundScannedBy: userID
                });
            }

            // Update WO Status
            let scannedCount = 0;
            if (wo.category === 'Inbound') {
                scannedCount = await WorkOrderProcess.count({
                    where: { workOrderID: woID, scannedAt: { [db.Sequelize.Op.not]: null } }
                });
            } else {
                scannedCount = await WorkOrderProcess.count({
                    where: { outboundWorkOrderID: woID, outboundScannedAt: { [db.Sequelize.Op.not]: null } }
                });
            }

            let newStatus = 'To-Do';
            if (scannedCount > 0) newStatus = 'On Progress';
            if (scannedCount >= wo.qty) newStatus = 'Done';

            if (wo.status !== newStatus) {
                await wo.update({ status: newStatus });
            }

            return {
                labelCode,
                scannedCount,
                totalQty: wo.qty,
                status: newStatus
            };

        } catch (error) {
            throw error; // Let the controller handle specific messages
        }
    }

    // Get detail process of work order (Inbound/Outbound)
    static async getWorkOrderProcess(woID) {
        try {
            const wo = await WorkOrder.findByPk(woID, {
                include: [
                    { model: Asset, as: 'asset' }
                ]
            });
            
            if (!wo) throw new Error("Work order tidak ditemukan");

            let scanned = [];
            let suggestions = [];

            if (wo.category === 'Inbound') {
                scanned = await WorkOrderProcess.findAll({
                    where: { workOrderID: woID },
                    include: [
                        { model: User, as: 'scanner', attributes: ['id', 'userName'] }
                    ],
                    order: [['labelCode', 'ASC']]
                });
            } else if (wo.category === 'Outbound') {
                scanned = await WorkOrderProcess.findAll({
                    where: { outboundWorkOrderID: woID },
                    include: [
                        { model: User, as: 'scanner', attributes: ['id', 'userName'] }, // Inbound scanner
                        { model: User, as: 'outboundScanner', attributes: ['id', 'userName'] } // Outbound scanner
                    ],
                    order: [['outboundScannedAt', 'ASC']]
                });

                const neededQty = wo.qty - scanned.length;
                if (neededQty > 0) {
                    suggestions = await WorkOrderProcess.findAll({
                        where: {
                            assetID: wo.assetID,
                            scannedAt: { [db.Sequelize.Op.not]: null },
                            outboundScannedAt: null
                        },
                        order: [['scannedAt', 'ASC']],
                        limit: neededQty
                    });
                }
            }

            return {
                workOrder: {
                    id: wo.id,
                    workOrderNumber: wo.workOrderNumber,
                    category: wo.category,
                    qty: wo.qty,
                    status: wo.status,
                    assetName: wo.asset ? wo.asset.assetName : null
                },
                scanned,
                suggestions
            };
        } catch (error) {
            throw new Error(`Gagal mengambil proses work order: ${error.message}`);
        }
    }
}

export default WorkOrderService;
