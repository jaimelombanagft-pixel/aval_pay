const fs = require('fs');
const path = require('path');
const { browser } = require('@wdio/globals');

class EvidenceManager {
    constructor(suiteName) {
        console.log('EvidenceManager initialized for suite:', suiteName);
        this.suiteName = suiteName;
        this.timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        this.startTime = Date.now();
        this.logs = [];
        this.recommendations = [];
        this.findings = [];
        
        // Define structure: evidencias/${suite_name}_${timestamp}/
        const rootDir = process.cwd();
        this.evidenceDir = path.join(rootDir, 'evidencias', `${this.suiteName}_${this.timestamp}`);
        this.screenshotsDir = path.join(this.evidenceDir, 'screenshots');
        this.logsDir = path.join(this.evidenceDir, 'logs');
        this.videosDir = path.join(this.evidenceDir, 'videos');

        // Create directories
        [this.evidenceDir, this.screenshotsDir, this.logsDir, this.videosDir].forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
        });
    }

    async captureStep(stepName, stepNumber, expected, actual, status) {
        const stepTimestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const screenshotName = `${this.suiteName}_step${stepNumber}_${stepTimestamp}.png`;
        const screenshotPath = path.join(this.screenshotsDir, screenshotName);

        // Capture screenshot
        try {
            await browser.saveScreenshot(screenshotPath);
        } catch (e) {
            console.error('Failed to capture screenshot', e);
        }

        // Record log
        const entry = {
            step: stepName,
            expected,
            actual,
            status,
            duration: Date.now() - this.startTime,
            timestamp: new Date().toISOString(),
            screenshotPath: `./screenshots/${screenshotName}`
        };
        this.logs.push(entry);

        // Write to JSON log file
        fs.writeFileSync(
            path.join(this.logsDir, 'execution_log.json'), 
            JSON.stringify(this.logs, null, 2)
        );
    }

    addFinding(finding) {
        this.findings.push(finding);
    }

    addRecommendation(recommendation) {
        this.recommendations.push(recommendation);
    }

    async saveVideo(videoBase64) {
        const videoPath = path.join(this.videosDir, `${this.suiteName}_${this.timestamp}.mp4`);
        try {
            const buffer = Buffer.from(videoBase64, 'base64');
            fs.writeFileSync(videoPath, buffer);
            console.log(`Video saved to: ${videoPath}`);
        } catch (e) {
            console.error('Failed to save video', e);
        }
    }

    async generateHtmlReport() {
        const reportPath = path.join(this.evidenceDir, 'reporte_final.html');
        const passCount = this.logs.filter(l => l.status === 'PASS').length;
        const failCount = this.logs.filter(l => l.status === 'FAIL').length;
        const totalTests = this.logs.length;
        const successRate = totalTests > 0 ? ((passCount / totalTests) * 100).toFixed(1) : 0;
        
        const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Reporte de Ejecución - ${this.suiteName}</title>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 20px; background-color: #f0f2f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .header { margin-bottom: 30px; border-bottom: 2px solid #eee; padding-bottom: 20px; }
        .header h1 { margin: 0; color: #1a1a1a; }
        .meta { color: #666; margin-top: 10px; }
        
        .executive-summary { background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 30px; border-left: 5px solid #007bff; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 20px; }
        .stat-card { background: white; padding: 15px; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); text-align: center; }
        .stat-value { font-size: 24px; font-weight: bold; color: #333; }
        .stat-label { color: #666; font-size: 14px; }
        .pass-rate { color: #28a745; }
        
        .section-title { color: #333; border-bottom: 2px solid #eee; padding-bottom: 10px; margin-top: 40px; }
        
        .findings-list, .recommendations-list { background: #fff; border: 1px solid #eee; border-radius: 6px; padding: 20px; }
        .findings-list li { color: #dc3545; margin-bottom: 10px; }
        .recommendations-list li { color: #28a745; margin-bottom: 10px; }
        
        table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #f8f9fa; color: #333; font-weight: 600; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        
        .status-pass { color: #28a745; font-weight: bold; background-color: #e6f4ea; text-align: center; border-radius: 4px; }
        .status-fail { color: #dc3545; font-weight: bold; background-color: #fce8e6; text-align: center; border-radius: 4px; }
        
        .screenshot-link { color: #007bff; text-decoration: none; }
        .screenshot-link:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Reporte Técnico de Ejecución: ${this.suiteName}</h1>
            <div class="meta">
                <p><strong>Fecha:</strong> ${new Date().toLocaleString()}</p>
                <p><strong>Duración Total:</strong> ${((Date.now() - this.startTime) / 1000).toFixed(2)}s</p>
            </div>
        </div>

        <div class="executive-summary">
            <h2>Resumen Ejecutivo</h2>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value pass-rate">${successRate}%</div>
                    <div class="stat-label">Tasa de Éxito</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${totalTests}</div>
                    <div class="stat-label">Total Pruebas</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" style="color: #28a745">${passCount}</div>
                    <div class="stat-label">Exitosas</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" style="color: #dc3545">${failCount}</div>
                    <div class="stat-label">Fallidas</div>
                </div>
            </div>
        </div>

        <h2 class="section-title">Hallazgos e Impacto</h2>
        <div class="findings-list">
            <ul>
                ${this.findings.length > 0 ? this.findings.map(f => `<li>${f}</li>`).join('') : '<li>No se registraron hallazgos críticos.</li>'}
            </ul>
        </div>

        <h2 class="section-title">Recomendaciones Estratégicas</h2>
        <div class="recommendations-list">
            <ul>
                ${this.recommendations.length > 0 ? this.recommendations.map(r => `<li>${r}</li>`).join('') : '<li>No se registraron recomendaciones.</li>'}
            </ul>
        </div>

        <h2 class="section-title">Detalle Técnico de Ejecución</h2>
        <table>
            <thead>
                <tr>
                    <th style="width: 20%">Paso / Escenario</th>
                    <th style="width: 25%">Resultado Esperado</th>
                    <th style="width: 25%">Resultado Actual</th>
                    <th style="width: 10%">Estado</th>
                    <th style="width: 10%">Duración</th>
                    <th style="width: 10%">Evidencia</th>
                </tr>
            </thead>
            <tbody>
                ${this.logs.map(log => `
                <tr>
                    <td>${log.step}</td>
                    <td>${log.expected}</td>
                    <td>${log.actual}</td>
                    <td><div class="status-${log.status.toLowerCase()}">${log.status}</div></td>
                    <td>${log.duration}ms</td>
                    <td><a href="${log.screenshotPath}" target="_blank" class="screenshot-link">Ver Imagen</a></td>
                </tr>
                `).join('')}
            </tbody>
        </table>
        
        <div style="margin-top: 30px; text-align: center; color: #666; font-size: 12px;">
            Generado automáticamente por EvidenceManager v1.0
        </div>
    </div>
</body>
</html>`;
        
        fs.writeFileSync(reportPath, html);
        console.log(`Report generated at: ${reportPath}`);
    }
}

module.exports = { EvidenceManager };
