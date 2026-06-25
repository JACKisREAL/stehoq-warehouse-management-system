// server.js - ES6 Modules
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import { sequelize } from "./src/models/index.js";
import authRoutes from "./src/routes/authRoutes.js";
import warehouseRoutes from "./src/routes/warehouseRoutes.js";
import storageBinRoutes from "./src/routes/storageBinRoutes.js";
import assetRoutes from "./src/routes/assetRoutes.js";
import supplierRoutes from "./src/routes/supplierRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";
import workOrderRoutes from "./src/routes/workOrderRoutes.js";
import reportRoutes from "./src/routes/reportRoutes.js";
import errorHandler from "./src/middleware/errorHandler.js";
import { specs } from "./swagger/swaggerConfig.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Swagger API Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Backend API",
    version: "1.0.0",
    endpoints: {
      docs: {
        swagger: "GET /api-docs",
      },
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        profile: "GET /api/auth/profile",
      },
      warehouses: {
        getAll: "GET /api/warehouses",
        getById: "GET /api/warehouses/:id",
        create: "POST /api/warehouses",
        update: "PUT /api/warehouses/:id",
        delete: "DELETE /api/warehouses/:id",
      },
      storageBins: {
        getAll: "GET /api/storage-bins",
        getById: "GET /api/storage-bins/:id",
        create: "POST /api/storage-bins",
        update: "PUT /api/storage-bins/:id",
        delete: "DELETE /api/storage-bins/:id",
      },
      assets: {
        getAll: "GET /api/assets",
        getById: "GET /api/assets/:id",
        create: "POST /api/assets",
        update: "PUT /api/assets/:id",
        delete: "DELETE /api/assets/:id",
      },
      suppliers: {
        getAll: "GET /api/suppliers",
        getById: "GET /api/suppliers/:id",
        create: "POST /api/suppliers",
        update: "PUT /api/suppliers/:id",
        delete: "DELETE /api/suppliers/:id",
      },
      users: {
        getAll: "GET /api/users",
        getById: "GET /api/users/:id",
        create: "POST /api/users",
        update: "PUT /api/users/:id",
        delete: "DELETE /api/users/:id",
      },
      workOrders: {
        getAll: "GET /api/work-orders",
        getById: "GET /api/work-orders/:id",
        getByCategory: "GET /api/work-orders/category/:category",
        create: "POST /api/work-orders",
        update: "PUT /api/work-orders/:id",
        delete: "DELETE /api/work-orders/:id",
        options: "GET /api/work-orders/options/all",
        scanOutbound : "POST /api/work-orders/:id/scan",
        recomendScan: "GET /api/work-orders/:id/outbound",
      },
      report: {
        getReportByData: "GET /api/reports/transactions?startDate=&endDate=",
        getReportByAssetWarehouse:"GET /api/reports/transactions?warehouseID=&storageBinID=",
        downloadReport: "GET /api/reports/transactions/download?startDate=&endDate=" 

      }

    },
  });
});
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/warehouses", warehouseRoutes);
app.use("/api/storage-bins", storageBinRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/users", userRoutes);
app.use("/api/work-orders", workOrderRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);
// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});
// Error handler
app.use(errorHandler);
// Database connection and server start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected");
    if (process.env.NODE_ENV === "development") {
      await sequelize.sync({ alter: true });
      console.log("✅ Database synced");
    }
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`🔗 http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};
startServer();
export default app;
