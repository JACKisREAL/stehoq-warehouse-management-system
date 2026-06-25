'use strict';

export default {
  async up(queryInterface) {
    await queryInterface.bulkInsert('suppliers', [
      {
        id: 'facfbe4f-0e76-46b2-ae48-147c1e2e0cdb',
        supplierNumber: 'SUP_01',
        supplierName: 'PT Sumber Makmur',
        supplierCategory: 'Local',
        address: 'Jakarta',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: crypto.randomUUID(),
        supplierNumber: 'SUP_02',
        supplierName: 'Global Import Ltd',
        supplierCategory: 'Import',
        address: 'Singapore',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('suppliers', null, {});
  }
};