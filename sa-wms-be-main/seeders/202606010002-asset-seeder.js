'use strict';

import crypto from 'crypto';

// UUID yang konsisten untuk seeded data
const ASSET_IDS = {
  FORKLIFT: '3b9ebf4a-57b4-4ee8-8883-515ff91796a8',
  PALLET_JACK: 'b5c8c1f3-2e9d-4f1a-9c7b-5a3d6e2f8a9b',
  RACK_SYSTEM: '9f3c7a21-8b6e-4d92-a5f1-3c8e7b2d6a4f'
};

export default {
  async up(queryInterface) {

    const assets = [
      {
        id: ASSET_IDS.FORKLIFT,
        assetNumber: "AST_01",
        assetName: "Forklift",
        category: "Large Asset",
        price: 150000000.00,
        remarks: "Heavy equipment",
        supplierID: 'facfbe4f-0e76-46b2-ae48-147c1e2e0cdb',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: ASSET_IDS.PALLET_JACK,
        assetNumber: "AST_02",
        assetName: "Pallet Jack",
        category: "Small Asset",
        price: 5000000.00,
        remarks: "Manual pallet mover",
        supplierID: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: ASSET_IDS.RACK_SYSTEM,
        assetNumber: "AST_03",
        assetName: "Rack System",
        category: "Medium Asset",
        price: 25000000.00,
        remarks: "Warehouse rack storage",
        supplierID: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert("assets", assets);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("assets", null, {});
  }
};