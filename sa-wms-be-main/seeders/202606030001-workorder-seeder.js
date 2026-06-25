'use strict';

import crypto from 'crypto';
import { STORAGE_BIN_IDS } from './202606020003-storagebin-seeder.js';
import { USER_IDS } from './202606020004-demo-users.js';

// Fixed UUIDs dari seeder lain
const WAREHOUSE_IDS = {
    MAIN: 'facfbe4f-0e76-46b2-ae48-147c1e2e0cdb' // WH_01
};

const ASSET_IDS = {
    FORKLIFT: '3b9ebf4a-57b4-4ee8-8883-515ff91796a8', // AST_01
    PALLET_JACK: 'b5c8c1f3-2e9d-4f1a-9c7b-5a3d6e2f8a9b', // AST_02
    RACK_SYSTEM: '9f3c7a21-8b6e-4d92-a5f1-3c8e7b2d6a4f' // AST_03
};

export default {
    async up(queryInterface) {
        const workOrders = [
            {
                id: crypto.randomUUID(),
                workOrderNumber: "WO_IN_01",
                category: "Inbound",
                warehouseID: WAREHOUSE_IDS.MAIN,
                storageBinID: STORAGE_BIN_IDS.WH_01_002,
                assetID: ASSET_IDS.FORKLIFT,
                qty: 10,
                remarks: "Penerimaan forklift baru dari supplier",
                status: "On Progress",
                createdBy: USER_IDS.USER_01,
                createdAt: new Date('2026-04-15'),
                updatedAt: new Date('2026-04-15')
            },
            {
                id: crypto.randomUUID(),
                workOrderNumber: "WO_IN_02",
                category: "Inbound",
                warehouseID: WAREHOUSE_IDS.MAIN,
                storageBinID: STORAGE_BIN_IDS.WH_01_001,
                assetID: ASSET_IDS.PALLET_JACK,
                qty: 10,
                remarks: "Stok pallet jack tambahan masuk",
                status: "On Progress",
                createdBy: USER_IDS.USER_01,
                createdAt: new Date('2026-04-16'),
                updatedAt: new Date('2026-04-17')
            },
            {
                id: crypto.randomUUID(),
                workOrderNumber: "WO_IN_03",
                category: "Inbound",
                warehouseID: WAREHOUSE_IDS.MAIN,
                storageBinID: STORAGE_BIN_IDS.WH_01_003,
                assetID: ASSET_IDS.RACK_SYSTEM,
                qty: 3,
                remarks: "Rak penyimpanan ukuran medium masuk",
                status: "To-Do",
                createdBy: USER_IDS.USER_01,
                createdAt: new Date('2026-04-17'),
                updatedAt: new Date('2026-04-17')
            },
            {
                id: crypto.randomUUID(),
                workOrderNumber: "WO_OUT_01",
                category: "Outbound",
                warehouseID: WAREHOUSE_IDS.MAIN,
                storageBinID: STORAGE_BIN_IDS.WH_01_002,
                assetID: ASSET_IDS.FORKLIFT,
                qty: 5,
                remarks: "Pengiriman forklift ke cabang regional",
                status: "Done",
                createdBy: USER_IDS.USER_01,
                createdAt: new Date('2026-04-16'),
                updatedAt: new Date('2026-04-17')
            },
            {
                id: crypto.randomUUID(),
                workOrderNumber: "WO_OUT_02",
                category: "Outbound",
                warehouseID: WAREHOUSE_IDS.MAIN,
                storageBinID: STORAGE_BIN_IDS.WH_01_001,
                assetID: ASSET_IDS.PALLET_JACK,
                qty: 5,
                remarks: "Pengiriman pallet jack ke lokasi operasional",
                status: "On Progress",
                createdBy: USER_IDS.USER_01,
                createdAt: new Date('2026-04-17'),
                updatedAt: new Date('2026-04-17')
            }
        ];

        await queryInterface.bulkInsert('workOrders', workOrders);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('workOrders', null, {});
    }
};
