import ReportService from "../services/reportService.js";

class ReportController {
    static async getTransactionReport(req, res, next) {
        try {
            const rows = await ReportService.getTransactionReport(req.query);

            res.json({
                success: true,
                data: rows,
            });
        } catch (error) {
            if (error.message.includes("tidak valid") || error.message.includes("wajib diisi")) {
                return res.status(400).json({
                    success: false,
                    message: error.message,
                });
            }

            next(error);
        }
    }

    static async downloadTransactionReport(req, res, next) {
        try {
            const rows = await ReportService.getTransactionReport(req.query);
            const csv = ReportService.toCsv(rows);
            const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

            res.setHeader("Content-Type", "text/csv; charset=utf-8");
            res.setHeader(
                "Content-Disposition",
                `attachment; filename="transaction-report-${timestamp}.csv"`
            );
            res.status(200).send(csv);
        } catch (error) {
            if (error.message.includes("tidak valid") || error.message.includes("wajib diisi")) {
                return res.status(400).json({
                    success: false,
                    message: error.message,
                });
            }

            next(error);
        }
    }
}

export default ReportController;
