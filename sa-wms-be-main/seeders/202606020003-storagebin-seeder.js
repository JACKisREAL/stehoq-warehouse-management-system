'use strict';

import crypto from 'crypto';

// UUID yang sudah didefinisikan di asset-seeder
const ASSET_IDS = {
  FORKLIFT: '3b9ebf4a-57b4-4ee8-8883-515ff91796a8', // AST_01 Large Asset
  PALLET_JACK: 'b5c8c1f3-2e9d-4f1a-9c7b-5a3d6e2f8a9b', // AST_02 Small Asset
  RACK_SYSTEM: '9f3c7a21-8b6e-4d92-a5f1-3c8e7b2d6a4f'  // AST_03 Medium Asset
};

// Fixed UUIDs untuk Storage Bins
export const STORAGE_BIN_IDS = {
  WH_01_001: 'c9f3b1a7-6d2e-4c8f-9a54-3e1d7b2f6a90',
  WH_01_002: '8a7d2f41-3c9b-4e6a-91d5-5f2c8b7a1e34',
  WH_01_003: 'f1b6c9d8-2a45-4f3e-b7c1-9d8a2e6f5b73'
};

export default {
  async up(queryInterface) {
    const storageBins = [
      {
        id: STORAGE_BIN_IDS.WH_01_001,
        storageBinAddress: "WH_01_001",
        warehouseID: 'facfbe4f-0e76-46b2-ae48-147c1e2e0cdb',
        category: 'Small Asset',
        assetAllocation: ASSET_IDS.PALLET_JACK,
        remarks: 'Storage untuk manual pallet mover',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: STORAGE_BIN_IDS.WH_01_002,
        storageBinAddress: "WH_01_002",
        warehouseID: 'facfbe4f-0e76-46b2-ae48-147c1e2e0cdb',
        category: 'Large Asset',
        assetAllocation: ASSET_IDS.FORKLIFT,
        remarks: 'Heavy equipment storage dengan akses forklift',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: STORAGE_BIN_IDS.WH_01_003,
        storageBinAddress: "WH_01_003",
        warehouseID: 'facfbe4f-0e76-46b2-ae48-147c1e2e0cdb',
        category: 'Medium Asset',
        assetAllocation: ASSET_IDS.RACK_SYSTEM,
        remarks: 'Warehouse rack storage system',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert("storageBins", storageBins);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("storageBins", null, {});
  }
};