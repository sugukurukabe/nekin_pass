import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export interface ApplicationFormData {
    // Personal Information
    nameRomaji: string;
    birthDate: string; // YYYY-MM-DD
    gender: 'male' | 'female';
    nationality: string;
    passportNumber: string;

    // Contact Information
    addressJapan?: string;
    addressHome: string;
    phone: string;
    email: string;

    // Pension Information
    pensionNumber: string;
    contributionPeriod: string;

    // Bank Account Information
    bankName: string;
    branchName: string;
    accountType: 'savings' | 'current' | 'ordinary';
    accountNumber: string;
    accountHolder: string;
}

/**
 * 公式PDFテンプレートを使用して申請書PDFを生成
 */
export async function generateApplicationPDF(data: ApplicationFormData): Promise<Uint8Array> {
    try {
        // 1. テンプレートを読み込み
        const templateUrl = '/templates/application_form_template.pdf';
        const templateBytes = await fetch(templateUrl).then(res => res.arrayBuffer());
        const pdfDoc = await PDFDocument.load(templateBytes);

        // 2. フォントを埋め込み
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

        // 3. ページを取得
        const pages = pdfDoc.getPages();
        const page1 = pages[0]; // 個人情報・住所
        const page2 = pages[1]; // 銀行・年金情報
        const page3 = pages[2]; // 職歴

        // ページサイズを取得
        const { width, height } = page1.getSize();

        // 4. Page 1: 個人情報を記入
        fillPage1(page1, data, font, fontBold, height);

        // 5. Page 2: 銀行・年金情報を記入
        fillPage2(page2, data, font, fontBold, height);

        // 6. PDFをバイト配列として返す
        const pdfBytes = await pdfDoc.save();
        return pdfBytes;
    } catch (error) {
        console.error('PDF生成エラー:', error);
        throw new Error('PDFの生成に失敗しました');
    }
}

/**
 * Page 1: 個人情報・住所を記入
 */
function fillPage1(page: any, data: ApplicationFormData, font: any, fontBold: any, height: number) {
    const fontSize = 10;
    const smallFontSize = 8;

    // 記入日 (今日の日付)
    const today = new Date();
    const year = today.getFullYear().toString();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');

    // 記入日 - Year (4桁)
    drawDigits(page, year, 145, height - 92, fontSize, font);

    // 記入日 - Month (2桁)
    drawDigits(page, month, 210, height - 92, fontSize, font);

    // 記入日 - Day (2桁)
    drawDigits(page, day, 245, height - 92, fontSize, font);

    // 永住許可 - No にチェック (デフォルト)
    page.drawText('X', { x: 115, y: height - 155, size: 12, font: fontBold });

    // 氏名 (Full Name)
    page.drawText(data.nameRomaji.toUpperCase(), {
        x: 145,
        y: height - 215,
        size: 11,
        font: fontBold,
    });

    // 生年月日 (8桁の個別ボックス: YYYYMMDD)
    const birthDate = data.birthDate.replace(/-/g, ''); // YYYYMMDD
    drawDigits(page, birthDate, 145, height - 245, fontSize, font);

    // 国籍 (Nationality)
    page.drawText(data.nationality.toUpperCase(), {
        x: 380,
        y: height - 245,
        size: fontSize,
        font,
    });

    // 離日後の住所 (Address after leaving Japan)
    const addressLines = splitAddress(data.addressHome);

    // House number, street, apartment number
    page.drawText(addressLines.street || '', {
        x: 145,
        y: height - 305,
        size: smallFontSize,
        font,
    });

    // City
    page.drawText(addressLines.city || '', {
        x: 145,
        y: height - 335,
        size: fontSize,
        font,
    });

    // State/Province
    page.drawText(addressLines.state || '', {
        x: 145,
        y: height - 365,
        size: fontSize,
        font,
    });

    // Postcode
    page.drawText(addressLines.postcode || '', {
        x: 145,
        y: height - 395,
        size: fontSize,
        font,
    });

    // Country
    page.drawText(addressLines.country || '', {
        x: 145,
        y: height - 425,
        size: fontSize,
        font,
    });
}

/**
 * Page 2: 銀行・年金情報を記入
 */
function fillPage2(page: any, data: ApplicationFormData, font: any, fontBold: any, height: number) {
    const fontSize = 10;
    const smallFontSize = 8;

    // SWIFT (BIC) code (11桁) - 仮でBankNameの最初の11文字
    const swiftCode = data.bankName.replace(/\s/g, '').toUpperCase().substring(0, 11).padEnd(11, ' ');
    drawDigits(page, swiftCode, 145, height - 115, fontSize, font);

    // Bank Name
    page.drawText(data.bankName.toUpperCase(), {
        x: 145,
        y: height - 155,
        size: fontSize,
        font,
    });

    // Branch Name
    page.drawText(data.branchName.toUpperCase(), {
        x: 145,
        y: height - 185,
        size: fontSize,
        font,
    });

    // Branch Address (仮で空欄)
    page.drawText('', {
        x: 145,
        y: height - 215,
        size: smallFontSize,
        font,
    });

    // City & Country (仮)
    page.drawText('', {
        x: 380,
        y: height - 215,
        size: smallFontSize,
        font,
    });

    // Account Number / IBAN
    page.drawText(data.accountNumber, {
        x: 145,
        y: height - 275,
        size: fontSize,
        font,
    });

    // Account Holder Name (Roman letters)
    page.drawText(data.accountHolder.toUpperCase(), {
        x: 145,
        y: height - 315,
        size: fontSize,
        font,
    });

    // Account Holder Name (Katakana) - 仮で空欄
    page.drawText('', {
        x: 145,
        y: height - 345,
        size: fontSize,
        font,
    });

    // 基礎年金番号 (Basic Pension Number: 4桁 + 6桁)
    const pensionNum = data.pensionNumber.replace(/-/g, '').padEnd(10, ' ');

    // 最初の4桁
    drawDigits(page, pensionNum.substring(0, 4), 145, height - 415, fontSize, font);

    // 次の6桁
    drawDigits(page, pensionNum.substring(4, 10), 235, height - 415, fontSize, font);

    // Symbol Number (記号番号) - 仮で空欄
    // drawDigits(page, '    ', 145, height - 445, fontSize, font);
    // drawDigits(page, '      ', 235, height - 445, fontSize, font);
}

/**
 * 数字を個別のボックスに描画
 */
function drawDigits(page: any, text: string, startX: number, y: number, fontSize: number, font: any) {
    const spacing = 13; // ボックス間の間隔
    for (let i = 0; i < text.length; i++) {
        page.drawText(text[i], {
            x: startX + (i * spacing),
            y: y,
            size: fontSize,
            font,
        });
    }
}

/**
 * 住所を分割 (簡易版)
 */
function splitAddress(address: string): {
    street: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
} {
    // 簡易的な分割 (実際にはユーザーに個別入力してもらう方が良い)
    const parts = address.split(',').map(p => p.trim());

    return {
        street: parts[0] || '',
        city: parts[1] || '',
        state: parts[2] || '',
        postcode: parts[3] || '',
        country: parts[parts.length - 1] || '',
    };
}
