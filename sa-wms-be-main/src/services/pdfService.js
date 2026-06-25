import puppeteer from 'puppeteer';
import QRCode from 'qrcode';

class PdfService {
    /**
     * Generate PDF Buffer for Asset Labels
     * @param {Array} labels Array of object { assetNumber, labelCode, assetName, price, supplierName }
     * @returns {Buffer} PDF buffer
     */
    static async generateLabelsPdf(labels) {
        const labelsPerPage = 10;
        const pages = [];

        for (let i = 0; i < labels.length; i += labelsPerPage) {
            pages.push(labels.slice(i, i + labelsPerPage));
        }

        let pagesHtml = '';

        for (const pageLabels of pages) {
            let gridHtml = '';
            for (const label of pageLabels) {
                // Generate QR Code as Base64 Data URL
                const qrDataUrl = await QRCode.toDataURL(label.labelCode, {
                    errorCorrectionLevel: 'M',
                    margin: 1,
                    width: 100
                });

                // Format price to IDR
                const priceFormatted = new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(label.price);

                gridHtml += `
                    <div class="label-box">
                        <div class="content-row">
                            <div class="asset-info">
                                <div class="asset-number">${label.assetNumber}</div>
                                <div class="asset-name">${label.assetName}</div>
                                <div class="asset-price">${priceFormatted}</div>
                            </div>
                            <div class="qr-section">
                                <div class="label-code">${label.labelCode}</div>
                                <div class="qr-border-box">
                                    <img src="${qrDataUrl}" class="qr-image" alt="QR Code" />
                                </div>
                            </div>
                        </div>
                        <div class="bottom-row">
                            <span>Kutu Koding</span>
                            <span>${label.supplierName || ''}</span>
                        </div>
                    </div>
                `;
            }

            pagesHtml += `
                <div class="page">
                    ${gridHtml}
                </div>
            `;
        }

        const htmlTemplate = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <style>
                    @page {
                        size: 21cm 29.7cm;
                        margin: 0;
                    }
                    body {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                        font-family: Arial, sans-serif;
                    }
                    .page {
                        width: 21cm;
                        height: 29.7cm;
                        padding-top: 2.7cm;
                        padding-bottom: 3cm;
                        padding-left: 2cm;
                        padding-right: 2cm;
                        box-sizing: border-box;
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        grid-template-rows: repeat(5, 1fr);
                        gap: 1cm 1cm;
                        page-break-after: always;
                    }
                    .label-box {
                        border: 1px solid #000;
                        border-radius: 4px;
                        padding: 10px;
                        display: flex;
                        flex-direction: column;
                        justify-content: space-between;
                        overflow: hidden;
                    }
                    .content-row {
                        display: flex;
                        justify-content: space-between;
                        flex: 1;
                    }
                    .asset-info {
                        flex: 1;
                        display: flex;
                        flex-direction: column;
                        justify-content: flex-start;
                        padding-right: 10px;
                        padding-top: 5px;
                    }
                    .asset-number {
                        font-size: 10px;
                        margin-bottom: 8px;
                    }
                    .asset-name {
                        font-size: 14px;
                        margin-bottom: 12px;
                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                    }
                    .asset-price {
                        font-size: 10px;
                        margin-top: auto;
                        margin-bottom: auto;
                    }
                    .qr-section {
                        display: flex;
                        flex-direction: column;
                        align-items: flex-start;
                        justify-content: flex-start;
                        padding-top: 5px;
                    }
                    .label-code {
                        font-size: 8px;
                        margin-bottom: 2px;
                        margin-left: 2px;
                    }
                    .qr-border-box {
                        border: 1px solid #000;
                        border-radius: 4px;
                        padding: 4px;
                        width: 70px;
                        height: 70px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }
                    .bottom-row {
                        display: flex;
                        justify-content: space-between;
                        font-size: 9px;
                        margin-top: 5px;
                    }
                    .qr-image {
                        width: 100%;
                        height: auto;
                    }
                </style>
            </head>
            <body>
                ${pagesHtml}
            </body>
            </html>
        `;

        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        try {
            const page = await browser.newPage();
            await page.setContent(htmlTemplate, { waitUntil: 'networkidle0' });
            
            const pdfBuffer = await page.pdf({
                printBackground: true,
                preferCSSPageSize: true
            });

            return pdfBuffer;
        } finally {
            await browser.close();
        }
    }
}

export default PdfService;
