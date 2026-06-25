/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Register user baru
 *     description: Membuat akun user baru dengan username, email, dan password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - email
 *               - phoneNumber
 *               - password
 *               - confirmPassword
 *             properties:
 *               userName:
 *                 type: string
 *                 example: "ilhamust"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "ilhamust@example.com"
 *               phoneNumber:
 *                 type: string
 *                 example: "0889239203"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "Password123!"
 *               confirmPassword:
 *                 type: string
 *                 format: password
 *                 example: "Password123!"
 *     responses:
 *       201:
 *         description: User berhasil didaftarkan
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User registered successfully"
 *                 data:
 *                   type: object
 *       400:
 *         description: Validasi gagal
 *       409:
 *         description: Email atau username sudah terdaftar
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Login user
 *     description: Login dengan email dan password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "ilhamust@example.com"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "Password123!"
 *     responses:
 *       200:
 *         description: Login berhasil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 token:
 *                   type: string
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Email atau password salah
 */

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     tags:
 *       - Authentication
 *     summary: Get user profile
 *     description: Mendapatkan profil user yang sedang login
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 email:
 *                   type: string
 *                 name:
 *                   type: string
 *       401:
 *         description: Token tidak valid atau expired
 */

/**
 * @swagger
 * /api/warehouses:
 *   get:
 *     tags:
 *       - Warehouses
 *     summary: Dapatkan semua warehouse
 *     description: Mendapatkan daftar semua warehouse (memerlukan autentikasi)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar warehouse
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       warehouseName:
 *                         type: string
 *                       remarks:
 *                         type: string
 *                       warehousesLocation:
 *                         type: string
 *       401:
 *         description: Unauthorized
 *   post:
 *     tags:
 *       - Warehouses
 *     summary: Buat warehouse baru
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - warehouseName
 *             properties:
 *               warehouseName:
 *                 type: string
 *                 example: "Gudang Jogja"
 *               remarks:
 *                 type: string
 *                 example: "Catatan optional"
 *               warehousesLocation:
 *                 type: string
 *                 example: "Jl. Jendral Sudirman No. 123, Yogyakarta"
 *     responses:
 *       201:
 *         description: Warehouse berhasil dibuat
 *       400:
 *         description: Validasi gagal
 */

/**
 * @swagger
 * /api/warehouses/options:
 *   get:
 *     tags:
 *       - Warehouses
 *     summary: Dapatkan semua warehouse name & id
 *     description: Mendapatkan semua list warehouse name & id untuk filter options
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar warehouse name & id
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       warehouseName:
 *                         type: string
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/warehouses/{id}:
 *   get:
 *     tags:
 *       - Warehouses
 *     summary: Dapatkan warehouse by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 warehouse ID
 *     responses:
 *       200:
 *         description: Detail warehouse
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *       404:
 *         description: Warehouse tidak ditemukan
 *   put:
 *     tags:
 *       - Warehouses
 *     summary: Update warehouse
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 warehouse ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               warehouseName:
 *                 type: string
 *                 example: "Gudang Jogja 2"
 *               remarks:
 *                 type: string
 *                 example: ""
 *               warehousesLocation:
 *                 type: string
 *                 example: "Jl. Jendral Sudirman No. 123, Yogyakarta"
 *     responses:
 *       200:
 *         description: Warehouse berhasil diupdate
 *       404:
 *         description: Warehouse tidak ditemukan
 *   delete:
 *     tags:
 *       - Warehouses
 *     summary: Hapus warehouse
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 warehouse ID
 *     responses:
 *       200:
 *         description: Warehouse berhasil dihapus
 *       404:
 *         description: Warehouse tidak ditemukan
 */

/**
 * @swagger
 * /api/storage-bins:
 *   get:
 *     tags:
 *       - Storage Bins
 *     summary: Dapatkan semua storage bin
 *     description: Mendapatkan daftar semua storage bin dengan pagination dan search (memerlukan autentikasi)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Nomor halaman
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Jumlah data per halaman
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Pencarian berdasarkan alamat atau kategori
 *     responses:
 *       200:
 *         description: Daftar storage bin
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       storageBinAddress:
 *                         type: string
 *                         example: "WH_01_001"
 *                       category:
 *                         type: string
 *                         enum: ["Small Asset", "Medium Asset", "Large Asset"]
 *                       warehouse:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           warehouseName:
 *                             type: string
 *                       asset:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           assetName:
 *                             type: string
 *                           category:
 *                             type: string
 *                       remarks:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *       401:
 *         description: Unauthorized - Token tidak valid
 *   post:
 *     tags:
 *       - Storage Bins
 *     summary: Buat storage bin baru
 *     description: Membuat storage bin baru dengan auto-generated address (format WH_XX_NNN)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - warehouseID
 *               - category
 *               - assetAllocation
 *             properties:
 *               warehouseID:
 *                 type: string
 *                 format: uuid
 *                 example: "facfbe4f-0e76-46b2-ae48-147c1e2e0cdb"
 *                 description: ID warehouse tempat storage bin berada
 *               category:
 *                 type: string
 *                 enum: ["Small Asset", "Medium Asset", "Large Asset"]
 *                 example: "Small Asset"
 *                 description: Kategori storage bin (harus match dengan asset category)
 *               assetAllocation:
 *                 type: string
 *                 format: uuid
 *                 example: "3b9ebf4a-57b4-4ee8-8883-515ff91796a8"
 *                 description: ID asset yang dialokasikan (1 bin = 1 asset)
 *               remarks:
 *                 type: string
 *                 example: "Storage untuk item kecil di dekat pintu masuk"
 *                 description: Catatan opsional
 *     responses:
 *       201:
 *         description: Storage bin berhasil dibuat (address auto-generated)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     storageBinAddress:
 *                       type: string
 *                       example: "WH_01_001"
 *       400:
 *         description: Validasi gagal - kategori tidak cocok atau aset sudah dialokasikan
 *       404:
 *         description: Warehouse atau Asset tidak ditemukan
 */

/**
 * @swagger
 * /api/storage-bins/options:
 *   get:
 *     tags:
 *       - Storage Bins
 *     summary: Dapatkan opsi dropdown storage bin
 *     description: Mendapatkan opsi storage bin untuk dropdown beserta data relasi asset yang tertaut.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: warehouseID
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter opsi berdasarkan warehouseID
 *     responses:
 *       200:
 *         description: Daftar opsi storage bin
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       storageBinAddress:
 *                         type: string
 *                       category:
 *                         type: string
 *                       warehouseID:
 *                         type: string
 *                         format: uuid
 *                       asset:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                           assetName:
 *                             type: string
 *       401:
 *         description: Unauthorized - Token tidak valid
 */

/**
 * @swagger
 * /api/storage-bins/{id}:
 *   get:
 *     tags:
 *       - Storage Bins
 *     summary: Dapatkan storage bin by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 storage bin ID
 *     responses:
 *       200:
 *         description: Detail storage bin
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     storageBinAddress:
 *                       type: string
 *                     category:
 *                       type: string
 *                     warehouse:
 *                       type: object
 *                     asset:
 *                       type: object
 *       404:
 *         description: Storage bin tidak ditemukan
 *   put:
 *     tags:
 *       - Storage Bins
 *     summary: Update storage bin
 *     description: Update storage bin (storageBinAddress tidak bisa diubah, auto-generated)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 storage bin ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               warehouseID:
 *                 type: string
 *                 format: uuid
 *                 description: (Optional) ID warehouse baru
 *               category:
 *                 type: string
 *                 enum: ["Small Asset", "Medium Asset", "Large Asset"]
 *                 description: (Optional) Kategori baru (jika ada asset dialokasikan, harus match category asset)
 *               assetAllocation:
 *                 type: string
 *                 format: uuid
 *                 description: (Optional) ID asset baru (only 1 asset per bin)
 *               remarks:
 *                 type: string
 *                 description: (Optional) Catatan
 *     responses:
 *       200:
 *         description: Storage bin berhasil diupdate
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *       400:
 *         description: Validasi gagal - kategori tidak cocok atau aset sudah dialokasikan
 *       404:
 *         description: Storage bin, warehouse, atau asset tidak ditemukan
 *   delete:
 *     tags:
 *       - Storage Bins
 *     summary: Hapus storage bin
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 storage bin ID
 *     responses:
 *       200:
 *         description: Storage bin berhasil dihapus
 *       404:
 *         description: Storage bin tidak ditemukan
 */

/**
 * @swagger
 * /api/assets:
 *   get:
 *     tags:
 *       - Assets
 *     summary: Dapatkan semua asset
 *     description: Mendapatkan daftar semua asset dengan pagination dan search (memerlukan autentikasi)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Nomor halaman
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Jumlah data per halaman
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Pencarian berdasarkan nama asset
 *     responses:
 *       200:
 *         description: Daftar asset
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       assetName:
 *                         type: string
 *                       category:
 *                         type: string
 *                         enum: ["Small Asset", "Medium Asset", "Large Asset"]
 *                       price:
 *                         type: number
 *                       remarks:
 *                         type: string
 *                       supplierID:
 *                         type: string
 *                         format: uuid
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *       401:
 *         description: Unauthorized - Token tidak valid
 *   post:
 *     tags:
 *       - Assets
 *     summary: Buat asset baru
 *     description: Membuat asset baru dengan kategori (Small Asset/Medium Asset/Large Asset) dan supplier opsional
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - assetName
 *               - category
 *               - price
 *             properties:
 *               assetName:
 *                 type: string
 *                 example: "Mesin Pemotong"
 *                 description: Nama asset
 *               category:
 *                 type: string
 *                 enum: ["Small Asset", "Medium Asset", "Large Asset"]
 *                 example: "Medium Asset"
 *                 description: Kategori asset (Small Asset, Medium Asset, atau Large Asset)
 *               price:
 *                 type: number
 *                 example: 5000000
 *                 description: Harga asset
 *               remarks:
 *                 type: string
 *                 example: "Mesin import berkualitas tinggi"
 *                 description: Catatan opsional
 *               supplierID:
 *                 type: string
 *                 format: uuid
 *                 description: ID supplier opsional
 *     responses:
 *       201:
 *         description: Asset berhasil dibuat
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *       400:
 *         description: Validasi gagal
 */

/**
 * @swagger
 * /api/assets/options:
 *   get:
 *     tags:
 *       - Assets
 *     summary: Dapatkan semua list asset name & id
 *     description: Mendapatkan semua list asset name & id untuk filter options
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter opsi berdasarkan kategori aset
 *       - in: query
 *         name: unallocated
 *         schema:
 *           type: boolean
 *         description: Jika true, hanya memunculkan aset yang belum memiliki storage bin
 *     responses:
 *       200:
 *         description: Daftar asset name & id
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       assetName:
 *                         type: string
 *       401:
 *         description: Unauthorized - Token tidak valid
 */

/**
 * @swagger
 * /api/assets/{id}:
 *   get:
 *     tags:
 *       - Assets
 *     summary: Dapatkan asset by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 asset ID
 *     responses:
 *       200:
 *         description: Detail asset
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     assetName:
 *                       type: string
 *                     category:
 *                       type: string
 *                     price:
 *                       type: number
 *                     remarks:
 *                       type: string
 *       404:
 *         description: Asset tidak ditemukan
 *   put:
 *     tags:
 *       - Assets
 *     summary: Update asset
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 asset ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               assetName:
 *                 type: string
 *                 example: "Mesin Pemotong 2"
 *               category:
 *                 type: string
 *                 enum: ["Small Asset", "Medium Asset", "Large Asset"]
 *               price:
 *                 type: number
 *                 example: 5500000
 *               remarks:
 *                 type: string
 *               supplierID:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Asset berhasil diupdate
 *       404:
 *         description: Asset tidak ditemukan
 *   delete:
 *     tags:
 *       - Assets
 *     summary: Hapus asset
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 asset ID
 *     responses:
 *       200:
 *         description: Asset berhasil dihapus
 *       404:
 *         description: Asset tidak ditemukan
 */

/**
 * @swagger
 * /api/suppliers:
 *   get:
 *     tags:
 *       - Suppliers
 *     summary: Dapatkan semua supplier
 *     description: Mendapatkan daftar semua supplier (memerlukan autentikasi)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar supplier
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       supplierName:
 *                         type: string
 *                       supplierCategory:
 *                         type: string
 *                       address:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *       401:
 *         description: Unauthorized - Token tidak valid
 *   post:
 *     tags:
 *       - Suppliers
 *     summary: Buat supplier baru
 *     description: Membuat supplier baru dengan kategori dan alamat
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - supplierName
 *               - supplierCategory
 *               - address
 *             properties:
 *               supplierName:
 *                 type: string
 *                 example: "PT Maju Jaya"
 *                 description: Nama supplier
 *               supplierCategory:
 *                 type: string
 *                 example: "Local"
 *                 description: Kategori supplier
 *               address:
 *                 type: string
 *                 example: "Jl. Merdeka No. 123, Jakarta"
 *                 description: Alamat supplier
 *     responses:
 *       201:
 *         description: Supplier berhasil dibuat
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *       400:
 *         description: Validasi gagal
 */

/**
 * @swagger
 * /api/suppliers/{id}:
 *   get:
 *     tags:
 *       - Suppliers
 *     summary: Dapatkan supplier by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 supplier ID
 *     responses:
 *       200:
 *         description: Detail supplier
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *       404:
 *         description: Supplier tidak ditemukan
 *   put:
 *     tags:
 *       - Suppliers
 *     summary: Update supplier
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 supplier ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               supplierName:
 *                 type: string
 *                 example: "PT Maju Jaya 2"
 *               supplierCategory:
 *                 type: string
 *                 example: "Local"
 *               address:
 *                 type: string
 *                 example: "Jl. Merdeka No. 456, Jakarta"
 *     responses:
 *       200:
 *         description: Supplier berhasil diupdate
 *       404:
 *         description: Supplier tidak ditemukan
 *   delete:
 *     tags:
 *       - Suppliers
 *     summary: Hapus supplier
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 supplier ID
 *     responses:
 *       200:
 *         description: Supplier berhasil dihapus
 *       404:
 *         description: Supplier tidak ditemukan
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Dapatkan semua user
 *     description: Mendapatkan daftar semua user (memerlukan autentikasi)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       userName:
 *                         type: string
 *                       email:
 *                         type: string
 *                       phoneNumber:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *       401:
 *         description: Unauthorized - Token tidak valid
 *   post:
 *     tags:
 *       - Users
 *     summary: Buat user baru
 *     description: Membuat user baru (admin only - memerlukan autentikasi)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - email
 *               - phoneNumber
 *               - password
 *               - passwordConfirmation
 *             properties:
 *               userName:
 *                 type: string
 *                 example: "Adi Prasetia"
 *                 description: Nama user
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "adi@example.com"
 *                 description: Email user
 *               phoneNumber:
 *                 type: string
 *                 example: "08123456789"
 *                 description: Nomor telepon user
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "SecurePass123!"
 *                 description: Password user (minimal 8 karakter, harus mengandung huruf besar, huruf kecil, dan angka)
 *               passwordConfirmation:
 *                 type: string
 *                 format: password
 *                 example: "SecurePass123!"
 *                 description: Konfirmasi password (harus sama dengan password)
 *     responses:
 *       201:
 *         description: User berhasil dibuat
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *       400:
 *         description: Validasi gagal
 */

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Dapatkan user by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 user ID
 *     responses:
 *       200:
 *         description: Detail user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     userName:
 *                       type: string
 *                     email:
 *                       type: string
 *                     phoneNumber:
 *                       type: string
 *       404:
 *         description: User tidak ditemukan
 *   put:
 *     tags:
 *       - Users
 *     summary: Update user
 *     description: Update profil user (dapat update userName, email, phoneNumber, atau password)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userName:
 *                 type: string
 *                 example: "Adi Prasetia Updated"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "adi.updated@example.com"
 *               phoneNumber:
 *                 type: string
 *                 example: "08987654321"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "NewSecurePass456!"
 *     responses:
 *       200:
 *         description: User berhasil diupdate
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *       404:
 *         description: User tidak ditemukan
 *   delete:
 *     tags:
 *       - Users
 *     summary: Hapus user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         description: UUID v4 user ID
 *     responses:
 *       200:
 *         description: User berhasil dihapus
 *       404:
 *         description: User tidak ditemukan
 */
