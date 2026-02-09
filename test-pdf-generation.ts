import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

interface ApplicationFormData {
    nameRomaji: string;
    birthDate: string;
    gender: 'male' | 'female';
    nationality: string;
    passportNumber: string;
    addressJapan?: string;
    addressHome: string;
    phone: string;
    email: string;
    pensionNumber: string;
    contributionPeriod: string;
    bankName: string;
    branchName: string;
    accountType: 'savings' | 'current' | 'ordinary';
    accountNumber: string;
    accountHolder: string;
}

const testData: ApplicationFormData = {
    nameRomaji: 'JOHN DOE',
    birthDate: '1990-01-01',
    gender: 'male',
    nationality: 'USA',
    passportNumber: 'A1234567',
    addressJapan: '',
    addressHome: '123 MAIN STREET, NEW YORK, NY 10001, USA',
    phone: '1234567890',
    email: 'test@test.com',
    pensionNumber: '1234-567890',
    contributionPeriod: '36',
    bankName: 'TEST BANK',
    branchName: 'TEST BRANCH',
    accountType: 'ordinary',
    accountNumber: '1234567',
    accountHolder: 'JOHN DOE',
};

function drawDigits(page: any, text: string, startX: number, y: number, fontSize: number, font: any) {
    const spacing = 13;
    for (let i = 0; i < text.length; i++) {
        page.drawText(text[i], {
            x: startX + (i * spacing),
            y: y,
            size: fontSize,
            font,
        });
    }
}

function splitAddress(address: string) {
    const parts = address.split(',').map(p => p.trim());
    return {
        street: parts[0] || '',
        city: parts[1] || '',
        state: parts[2] || '',
        postcode: parts[3] || '',
        country: parts[parts.length - 1] || '',
    };
}

async function testPDFGeneration() {
    try {
        console.log('Loading PDF template from filesystem...');
        const templatePath = path.join(process.cwd(), 'public', 'templates', 'application_form_template.pdf');
        const templateBytes = fs.readFileSync(templatePath);

        console.log('Loading PDF document...');
        const pdfDoc = await PDFDocument.load(templateBytes);

        console.log('Embedding fonts...');
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

        console.log('Getting pages...');
        const pages = pdfDoc.getPages();
        const page1 = pages[0];
        const page2 = pages[1];

        const { width, height } = page1.getSize();
        console.log(`Page size: ${width} x ${height}`);

        console.log('Filling Page 1 with corrected coordinates...');
        const fontSize = 10;
        const smallFontSize = 8;

        // Page 1: Date entry
        const today = new Date();
        const year = today.getFullYear().toString();
        const month = (today.getMonth() + 1).toString().padStart(2, '0');
        const day = today.getDate().toString().padStart(2, '0');

        drawDigits(page1, year, 430, 637, fontSize, font);
        drawDigits(page1, month, 500, 637, fontSize, font);
        drawDigits(page1, day, 550, 637, fontSize, font);

        // Permanent residence - No
        page1.drawText('X', { x: 400, y: 362, size: 10, font: fontBold });

        // Name
        page1.drawText(testData.nameRomaji.toUpperCase(), {
            x: 150,
            y: 272,
            size: 11,
            font: fontBold,
        });

        // Birth date
        const birthDate = testData.birthDate.replace(/-/g, '');
        drawDigits(page1, birthDate.substring(0, 4), 150, 232, fontSize, font);
        drawDigits(page1, birthDate.substring(4, 6), 220, 232, fontSize, font);
        drawDigits(page1, birthDate.substring(6, 8), 270, 232, fontSize, font);

        // Nationality
        page1.drawText(testData.nationality.toUpperCase(), {
            x: 380,
            y: 232,
            size: fontSize,
            font,
        });

        // Address
        const addressLines = splitAddress(testData.addressHome);
        page1.drawText(addressLines.street || '', { x: 150, y: 149, size: smallFontSize, font });
        page1.drawText(addressLines.city || '', { x: 150, y: 99, size: fontSize, font });
        page1.drawText(addressLines.state || '', { x: 150, y: 58, size: fontSize, font });
        page1.drawText(addressLines.postcode || '', { x: 150, y: 20, size: fontSize, font });
        page1.drawText(addressLines.country || '', { x: 150, y: 5, size: fontSize, font });

        console.log('Filling Page 2 with corrected coordinates...');

        // Page 2: Bank info
        const swiftCode = testData.bankName.replace(/\\s/g, '').toUpperCase().substring(0, 11).padEnd(11, ' ');
        drawDigits(page2, swiftCode, 150, 750, fontSize, font);

        page2.drawText(testData.bankName.toUpperCase(), { x: 150, y: 710, size: fontSize, font });
        page2.drawText(testData.branchName.toUpperCase(), { x: 150, y: 672, size: fontSize, font });
        page2.drawText(testData.accountNumber, { x: 150, y: 477, size: fontSize, font });
        page2.drawText(testData.accountHolder.toUpperCase(), { x: 150, y: 437, size: fontSize, font });

        // Pension number
        const pensionNum = testData.pensionNumber.replace(/-/g, '').padEnd(10, ' ');
        drawDigits(page2, pensionNum.substring(0, 4), 150, 322, fontSize, font);
        drawDigits(page2, pensionNum.substring(4, 10), 235, 322, fontSize, font);

        console.log('Saving PDF...');
        const pdfBytes = await pdfDoc.save();

        const outputPath = path.join(process.cwd(), 'test_application_form.pdf');
        fs.writeFileSync(outputPath, pdfBytes);

        console.log(`✅ PDF generated successfully!`);
        console.log(`📄 Output: ${outputPath}`);
        console.log(`📊 File size: ${pdfBytes.length} bytes`);
    } catch (error) {
        console.error('❌ Error generating PDF:', error);
        process.exit(1);
    }
}

testPDFGeneration();
