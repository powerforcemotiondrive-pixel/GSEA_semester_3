/**
 * GSEA Semester 3 - Session 4 Lesson Worksheet (v2) PDF Generator
 * Author: Phil PARRIS (ENAC LH/LAN)
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const docsOutDir = path.resolve(rootDir, '..', 'ENAC_docs', 'gsea', 's3', 'm1');
fs.mkdirSync(docsOutDir, { recursive: true });
const outputPath = path.join(docsOutDir, 'GSEA_S3_M1_S4_Lesson_Worksheet_v2.pdf');
const htmlTemplatePath = path.join(__dirname, 's4_worksheet_v2_template.html');

if (!fs.existsSync(htmlTemplatePath)) {
  console.error("HTML template not found:", htmlTemplatePath);
  process.exit(1);
}

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!fs.existsSync(chromePath)) {
  console.error("Chrome executable not found at:", chromePath);
  process.exit(1);
}

const cmd = `"${chromePath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${outputPath}" "${htmlTemplatePath}"`;

console.log("Generating Session 4 Lesson Worksheet (v2) PDF...");
execSync(cmd);
console.log("✓ PDF generated successfully at:", outputPath);

const stats = fs.statSync(outputPath);
console.log("File size:", stats.size, "bytes (" + (stats.size / 1024).toFixed(1) + " KB)");
