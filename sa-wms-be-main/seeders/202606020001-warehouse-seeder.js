'use strict';

import crypto from 'crypto';

export default {
  async up(queryInterface) {

    const warehouses = [
      {
        id: 'facfbe4f-0e76-46b2-ae48-147c1e2e0cdb',
        warehouseNumber: "WH_01",
        warehouseName: "Main Warehouse",
        remarks: "Gudang utama",
        warehousesLocation: "Sleman, Yogyakarta",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: crypto.randomUUID(),
        warehouseNumber: "WH_02",
        warehouseName: "Backup Warehouse",
        remarks: "Gudang cadangan",
        warehousesLocation: "Depok, Jawa Barat",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert("warehouses", warehouses);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("warehouses", null, {});
  }
};