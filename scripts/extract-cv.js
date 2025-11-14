const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse-fork');

async function extractPDF() {
  const pdfPath = path.join(__dirname, '..', 'Ashokan_K_Resume__V1_.pdf');
  const dataBuffer = fs.readFileSync(pdfPath);
  
  try {
    const data = await pdfParse(dataBuffer);
    console.log('=== CV TEXT EXTRACTED ===\n');
    console.log(data.text);
    console.log('\n=== END OF CV ===');
    
    // Save to a text file for easy reference
    const outputPath = path.join(__dirname, '..', 'cv-extracted.txt');
    fs.writeFileSync(outputPath, data.text);
    console.log(`\nSaved to: ${outputPath}`);
    return data.text;
  } catch (error) {
    console.error('Error extracting PDF:', error);
    throw error;
  }
}

extractPDF();
