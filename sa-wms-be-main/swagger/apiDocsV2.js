/**
 * @swagger
 * /api/work-orders:
 * get:
 * tags:
 * - Work Orders
 * summary: Dapatkan semua Work Order
 * description: Mengambil daftar WO dengan filter kategori (Inbound/Outbound) dan status.
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: query
 * name: category
 * schema:
 * type: string
 * enum: [Inbound, Outbound]
 * - in: query
 * name: status
 * schema:
 * type: string
 * enum: [To-Do, On Progress, Done]
 * responses:
 * 200:
 * description: Daftar Work Order berhasil diambil.
 * post:
 * tags:
 * - Work Orders
 * summary: Buat Work Order baru (Inbound/Outbound)
 * description: Membuat dokumen perintah kerja. WO Number akan auto-generated dengan prefix WO_IN atau WO_OUT.
 * security:
 * - bearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required:
 * - category
 * - warehouseID
 * - storageBinID
 * - assetID
 * - qty
 * properties:
 * category:
 * type: string
 * enum: [Inbound, Outbound]
 * example: "Inbound"
 * warehouseID:
 * type: string
 * format: uuid
 * storageBinID:
 * type: string
 * format: uuid
 * assetID:
 * type: string
 * format: uuid
 * qty:
 * type: integer
 * example: 10
 * remarks:
 * type: string
 * responses:
 * 201:
 * description: Work Order berhasil dibuat.
 */

/**
 * @swagger
 * /api/work-orders/{id}/scan:
 * post:
 * tags:
 * - Work Orders
 * summary: Proses Scan Label (Inbound/Outbound)
 * description: Melakukan scan label berdasarkan WO. Untuk Outbound, berlaku aturan FIFO (scan harus urut dari inbound terlama).
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema:
 * type: string
 * format: uuid
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required:
 * - labelCode
 * properties:
 * labelCode:
 * type: string
 * example: "AST_01_000001"
 * responses:
 * 200:
 * description: Scan berhasil, status WO akan terupdate otomatis.
 * 400:
 * description: Duplicate scan atau tidak sesuai urutan FIFO.
 */

/**
 * @swagger
 * /api/work-orders/{id}/details:
 * get:
 * tags:
 * - Work Orders
 * summary: Detail Process Work Order
 * description: Menampilkan list label yang sudah terscan dalam satu WO.
 * security:
 * - bearerAuth: []
 * responses:
 * 200:
 * description: Detail hasil scan (Scanned At, Scanned By, Label Code).
 */

/**
 * @swagger
 * /api/reports/transactions:
 * get:
 * tags:
 * - Reports
 * summary: Get Transaction Log
 * description: Mendapatkan log transaksi inbound-outbound. Data ini bersifat read-only.
 * security:
 * - bearerAuth: []
 * responses:
 * 200:
 * description: Daftar log transaksi lengkap dengan info label dan penanggung jawab.
 */

/**
 * @swagger
 * /api/reports/export-excel:
 * get:
 * tags:
 * - Reports
 * summary: Download Report Excel
 * description: Mengunduh log transaksi dalam format Excel.
 * security:
 * - bearerAuth: []
 * responses:
 * 200:
 * description: File Excel berhasil digenerate.
 */

/**
 * @swagger
 * /api/analytics/stock-summary:
 * get:
 * tags:
 * - Analytics
 * summary: Summary Total Stock
 * description: Mendapatkan data ringkasan stok untuk visualisasi chart.
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: query
 * name: warehouseID
 * schema:
 * type: string
 * format: uuid
 * - in: query
 * name: storageBinID
 * schema:
 * type: string
 * format: uuid
 * responses:
 * 200:
 * description: Data summary stok berdasarkan filter.
 */
