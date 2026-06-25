'use strict';

import crypto from 'crypto';
import { QueryTypes } from 'sequelize';
import { USER_IDS } from './202606020004-demo-users.js';

const WORK_ORDER_NUMBERS = {
  INBOUND: 'WO_IN_01',
  OUTBOUND: 'WO_OUT_01',
};

const ASSET_IDS = {
  FORKLIFT: '3b9ebf4a-57b4-4ee8-8883-515ff91796a8',
};

const PROCESS_ROWS = [
  {
    labelCode: 'AST_01_000001',
    scannedAt: '2026-04-18T16:00:00Z',
    outboundScannedAt: '2026-04-19T15:00:00Z',
  },
  {
    labelCode: 'AST_01_000002',
    scannedAt: '2026-04-18T17:00:00Z',
    outboundScannedAt: '2026-04-19T16:00:00Z',
  },
  {
    labelCode: 'AST_01_000003',
    scannedAt: '2026-04-18T18:00:00Z',
    outboundScannedAt: '2026-04-19T17:00:00Z',
  },
  {
    labelCode: 'AST_01_000004',
    scannedAt: '2026-04-18T19:00:00Z',
    outboundScannedAt: '2026-04-19T18:00:00Z',
  },
  {
    labelCode: 'AST_01_000005',
    scannedAt: '2026-04-18T20:00:00Z',
    outboundScannedAt: '2026-04-19T19:00:00Z',
  },
  {
    labelCode: 'AST_01_000006',
    scannedAt: '2026-04-18T21:00:00Z',
    outboundScannedAt: null,
  },
  {
    labelCode: 'AST_01_000007',
    scannedAt: '2026-04-18T22:00:00Z',
    outboundScannedAt: null,
  },
  {
    labelCode: 'AST_01_000008',
    scannedAt: '2026-04-18T23:00:00Z',
    outboundScannedAt: null,
  },
];

async function getWorkOrderMap(queryInterface) {
  const workOrders = await queryInterface.sequelize.query(
    `
      SELECT id, "workOrderNumber"
      FROM "workOrders"
      WHERE "workOrderNumber" IN (:inboundWorkOrder, :outboundWorkOrder)
    `,
    {
      replacements: {
        inboundWorkOrder: WORK_ORDER_NUMBERS.INBOUND,
        outboundWorkOrder: WORK_ORDER_NUMBERS.OUTBOUND,
      },
      type: QueryTypes.SELECT,
    }
  );

  return workOrders.reduce((acc, row) => {
    acc[row.workOrderNumber] = row.id;
    return acc;
  }, {});
}

export default {
  async up(queryInterface) {
    const workOrderMap = await getWorkOrderMap(queryInterface);
    const inboundWorkOrderID = workOrderMap[WORK_ORDER_NUMBERS.INBOUND];
    const outboundWorkOrderID = workOrderMap[WORK_ORDER_NUMBERS.OUTBOUND];

    if (!inboundWorkOrderID) {
      throw new Error(`Work order ${WORK_ORDER_NUMBERS.INBOUND} tidak ditemukan`);
    }

    if (!outboundWorkOrderID) {
      throw new Error(`Work order ${WORK_ORDER_NUMBERS.OUTBOUND} tidak ditemukan`);
    }

    const now = new Date();
    const workOrderProcesses = PROCESS_ROWS.map((row) => ({
      id: crypto.randomUUID(),
      workOrderID: inboundWorkOrderID,
      assetID: ASSET_IDS.FORKLIFT,
      labelCode: row.labelCode,
      scannedAt: row.scannedAt,
      scannedBy: USER_IDS.USER_01,
      outboundWorkOrderID: row.outboundScannedAt ? outboundWorkOrderID : null,
      outboundScannedAt: row.outboundScannedAt,
      outboundScannedBy: row.outboundScannedAt ? USER_IDS.USER_01 : null,
      createdAt: now,
      updatedAt: now,
    }));

    await queryInterface.bulkInsert('workOrderProcesses', workOrderProcesses, {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('workOrderProcesses', {
      labelCode: PROCESS_ROWS.map((row) => row.labelCode),
    }, {});
  },
};
