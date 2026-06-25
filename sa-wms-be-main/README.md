# SA-WMS Backend API

Backend API untuk Sistem Aplikasi Warehouse Management System (WMS).

## 🛠️ Teknologi yang Digunakan

| Teknologi | Versi | Keterangan |
|-----------|-------|-----------|
| **Node.js** | ^16 | JavaScript Runtime |
| **Express.js** | ^5.2.1 | Framework REST API |
| **PostgreSQL** | ^12 | Database Relasional |
| **Sequelize** | ^6.37.8 | ORM untuk Node.js |
| **JWT** | ^9.0.3 | JSON Web Token (Authentication) |
| **Bcryptjs** | ^3.0.3 | Password Hashing |
| **Helmet** | ^8.1.0 | Security Headers |
| **CORS** | ^2.8.6 | Cross-Origin Resource Sharing |
| **Morgan** | ^1.10.1 | HTTP Request Logging |

## 📋 Prasyarat

Sebelum menjalankan project, pastikan sudah terinstall:
- Node.js (v16 atau lebih tinggi)
- PostgreSQL (v12 atau lebih tinggi)
- npm atau yarn

## 🚀 Cara Menjalankan Project

### 1. Clone Repository
```bash
git clone https://gitlab.com/maulidi.adiprasetia/sa-wms-be.git
cd sa-wms-be
```

### 2. Instalasi Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Buat file `.env` di root directory:
```
# Server Configuration
NODE_ENV=development
PORT=3000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name

# JWT Secret
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

### 4. Setup Database
Jalankan migration untuk membuat tabel:
```bash
npm run db:migrate
```

### 5. Seed Database (Opsional)
Untuk menambahkan data awal:
```bash
npm run db:seed
```

### 6. Jalankan Server

**Development Mode** (dengan auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📌 API Endpoints

### Authentication
- `POST /api/auth/register` - Registrasi user baru
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get profil user (Protected)

### Warehouse
- `GET /api/warehouses` - Get daftar warehouse (Protected)
- `POST /api/warehouses` - Buat warehouse baru (Protected)
- `GET /api/warehouses/:id` - Get detail warehouse (Protected)
- `PUT /api/warehouses/:id` - Update warehouse (Protected)
- `DELETE /api/warehouses/:id` - Hapus warehouse (Protected)

### Storage Bins
- `GET /api/storage-bins` - Get daftar storage bin dengan pagination (Protected)
- `POST /api/storage-bins` - Buat storage bin baru (Protected)
- `GET /api/storage-bins/:id` - Get detail storage bin (Protected)
- `PUT /api/storage-bins/:id` - Update storage bin (Protected)
- `DELETE /api/storage-bins/:id` - Hapus storage bin (Protected)

### Assets
- `GET /api/assets` - Get daftar asset dengan pagination dan search (Protected)
- `POST /api/assets` - Buat asset baru (Protected)
- `GET /api/assets/:id` - Get detail asset (Protected)
- `PUT /api/assets/:id` - Update asset (Protected)
- `DELETE /api/assets/:id` - Hapus asset (Protected)

### Suppliers
- `GET /api/suppliers` - Get daftar supplier (Protected)
- `POST /api/suppliers` - Buat supplier baru (Protected)
- `GET /api/suppliers/:id` - Get detail supplier (Protected)
- `PUT /api/suppliers/:id` - Update supplier (Protected)
- `DELETE /api/suppliers/:id` - Hapus supplier (Protected)

### Users
- `GET /api/users` - Get daftar user (Protected)
- `POST /api/users` - Buat user baru (Protected)
- `GET /api/users/:id` - Get detail user (Protected)
- `PUT /api/users/:id` - Update user (Protected)
- `DELETE /api/users/:id` - Hapus user (Protected)

### Storage Bins Features
- **Auto-Generated Address**: Format `WH_XX_NNN` (e.g., WH_01_001)
- **One-to-One Allocation**: 1 Storage Bin = 1 Asset
- **Category Validation**: Asset dan Storage Bin harus punya kategori yang sama
- **Categories**:
  - Small Asset
  - Medium Asset
  - Large Asset

## 🔗 API Documentation

API documentation tersedia melalui Swagger UI:

**Development**: `http://localhost:3000/api-docs`

Gunakan Bearer Token di Authorization header untuk protected endpoints:
```
Authorization: Bearer <your_jwt_token>
```

## 📁 Struktur Direktori

```
src/
├── config/          # Konfigurasi (database)
├── controllers/     # Request Handler
├── middleware/      # Custom Middleware
├── models/          # Database Models
├── routes/          # API Routes
├── services/        # Business Logic
├── utils/           # Helper Functions & Constants
└── validations/     # Input Validation
migrations/          # Database Migrations
seeders/             # Database Seeders
```

## 📝 Scripts Tersedia

```bash
npm start          # Jalankan server
npm run dev        # Jalankan dengan nodemon (auto-reload)
npm run db:migrate # Jalankan database migration
npm run db:seed    # Seed database dengan data awal
```

## 🔐 Fitur Keamanan

- ✅ Password hashing dengan bcryptjs
- ✅ JWT Authentication
- ✅ CORS Protection
- ✅ Helmet Security Headers
- ✅ Request Validation

## 📖 Request/Response Format

### Successful Response (201/200)
```json
{
  "success": true,
  "message": "Operasi berhasil",
  "data": { /* response data */ },
  "pagination": { /* optional */ }
}
```

### Error Response (400/404/500)
```json
{
  "success": false,
  "message": "Error description"
}
```
## 📧 Support

Untuk pertanyaan atau masalah, silakan hubungi tim development.

---

**Created:** 2026 | **Version:** 1.0.0
