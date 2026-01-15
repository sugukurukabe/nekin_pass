import { NextRequest, NextResponse } from 'next/server';

// PDF Generation API for Lump-sum Withdrawal Application Forms
// This API generates PDF documents for the pension withdrawal application

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string }> }
) {
  const { type } = await params;
  const searchParams = request.nextUrl.searchParams;
  const locale = searchParams.get('locale') || 'ja';

  try {
    // Generate PDF based on document type
    const pdfBuffer = await generatePDF(type, locale);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${type}_${locale}.pdf"`,
        'Content-Length': pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}

async function generatePDF(type: string, locale: string): Promise<Buffer> {
  // For production, use PDFKit:
  // const PDFDocument = require('pdfkit');
  // const doc = new PDFDocument();
  // const buffers = [];
  // doc.on('data', (chunk) => buffers.push(chunk));
  // doc.on('end', () => Promise.resolve(Buffer.concat(buffers)));
  //
  // // Add content to PDF
  // doc.fontSize(20).text(getPDFTitle(type, locale), { align: 'center' });
  // ... add form fields ...
  // doc.end();
  //
  // return doc;

  // For now, return a simple text-based PDF as placeholder
  // This will be replaced with actual PDF generation in production
  const content = generatePDFContent(type, locale);

  // Simple PDF header
  const pdfHeader = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length ${content.length} >>
stream
BT
/F1 12 Tf
50 700 Td
${content.split('\n').map((line, i) => `${i * 15} Td (${line}) Tj`).join('\n')}
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000250 00000 n
0000001000 00000 n
trailer
<< /Size 6 /Root 1 0 R >>
startxref
1200
%%EOF`;

  return Buffer.from(pdfHeader + content);
}

function generatePDFContent(type: string, locale: string): string {
  const contentByType: Record<string, string[]> = {
    'application_form': getApplicationFormContent(locale),
    'example': getExampleContent(locale),
    'guide': getGuideContent(locale),
  };

  return (contentByType[type] || getApplicationFormContent(locale)).join('\n');
}

function getApplicationFormContent(locale: string): string[] {
  const translations: Record<string, Record<string, string[]>> = {
    ja: {
      title: ['脱退一時金裁定請求書', ''],
      section1: ['1. 申请人信息（ローマ字で記入）', '氏名（ローマ字）: _____________________'],
      section2: ['2. 国籍・住所', '国籍: _____________________'],
      section3: ['3. 年金加入情報', '加入期間: ____年____月'],
      section4: ['4. 帰国情報', '出国日: ____年____月____日'],
      section5: ['5. 受取口座情報', '銀行名: _____________________'],
      footer: ['以上', '記入日: ____年____月____日'],
    },
    en: {
      title: ['Lump-sum Withdrawal Application Form', ''],
      section1: ['1. Applicant Information (in Roman letters)', 'Name: _____________________'],
      section2: ['2. Nationality / Address', 'Nationality: _____________________'],
      section3: ['3. Pension Enrollment Information', 'Enrollment Period: ____ years ____ months'],
      section4: ['4. Departure Information', 'Date of Departure: ____/____/____'],
      section5: ['5. Bank Account Information', 'Bank Name: _____________________'],
      footer: ['Above is true and correct.', 'Date: ____/____/____'],
    },
    vi: {
      title: ['Đơn yêu cầu thanh toán một lần', ''],
      section1: ['1. Thông tin người nộp đơn (bằng chữ cái La Mã)', 'Họ và tên: _____________________'],
      section2: ['2. Quốc tịch / Địa chỉ', 'Quốc tịch: _____________________'],
      section3: ['3. Thông tin tham gia lương hưu', 'Thời gian tham gia: ____ năm ____ tháng'],
      section4: ['4. Thông tin xuất cảnh', 'Ngày xuất cảnh: ____/____/____'],
      section5: ['5. Thông tin tài khoản ngân hàng', 'Tên ngân hàng: _____________________'],
      footer: ['Trên đây là sự thật và chính xác.', 'Ngày: ____/____/____'],
    },
    id: {
      title: ['Formulir Permintaan Penarikan Lump-sum', ''],
      section1: ['1. Informasi Pemohon (huruf Roman)', 'Nama: _____________________'],
      section2: ['2. Kewarganegaraan / Alamat', 'Kewarganegaraan: _____________________'],
      section3: ['3. Informasi Kepesertaan Pensiun', 'Periode Kepesertaan: ____ tahun ____ bulan'],
      section4: ['4. Informasi Keberangkatan', 'Tanggal Keberangkatan: ____/____/____'],
      section5: ['5. Informasi Rekening Bank', 'Nama Bank: _____________________'],
      footer: ['Demikian adalah benar dan lengkap.', 'Tanggal: ____/____/____'],
    },
  };

  const content = translations[locale] || translations.en;
  return [
    content.title[0],
    content.title[1],
    '',
    '─────────────────────────────',
    '',
    content.section1[0],
    content.section1[1],
    '生年月日 / Date of Birth: ____/____/____',
    '',
    content.section2[0],
    content.section2[1],
    '住所 / Address: ________________________________',
    '',
    content.section3[0],
    content.section3[1],
    '年金種類 / Pension Type: _____________________',
    '',
    content.section4[0],
    content.section4[1],
    '',
    content.section5[0],
    content.section5[1],
    '支行名 / Branch Name: _____________________',
    '口座番号 / Account Number: _____________________',
    '名義人 / Account Holder: _____________________',
    '',
    '─────────────────────────────',
    '',
    content.footer[0],
    content.footer[1],
    '',
    '',
    '日本年金機構 御中',
    'To: Japan Pension Service',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━',
  ];
}

function getExampleContent(locale: string): string[] {
  const translations: Record<string, string[]> = {
    ja: [
      '記入例 / Example',
      '',
      '─────────────────────────────',
      '',
      '【氏名 / Name】',
      'TANAKA HANAKO',
      '',
      '【生年月日 / Date of Birth】',
      '1990年1月1日 / January 1, 1990',
      '',
      '【住所 / Address】',
      '東京都新宿区西新宿1-1-1',
      '1-1-1 Nishi-Shinjuku, Shinjuku-ku, Tokyo',
      '',
      '【銀行情報 / Bank Information】',
      '三菱UFJ銀行 / Mitsubishi UFJ Bank',
      '新宿支行 / Shinjuku Branch',
      '普通預金 / Ordinary Deposit',
      '1234567',
      'TANAKA HANAKO',
    ],
    en: [
      'Fill-out Example / Example',
      '',
      '─────────────────────────────',
      '',
      '【Name】',
      'TANAKA HANAKO',
      '',
      '【Date of Birth】',
      'January 1, 1990',
      '',
      '【Address】',
      '1-1-1 Nishi-Shinjuku, Shinjuku-ku, Tokyo',
      '',
      '【Bank Information】',
      'Mitsubishi UFJ Bank',
      'Shinjuku Branch',
      'Ordinary Deposit',
      '1234567',
      'TANAKA HANAKO',
    ],
  };

  return translations[locale] || translations.en;
}

function getGuideContent(locale: string): string[] {
  const translations: Record<string, string[]> = {
    ja: [
      '脱退一時金申請ガイド',
      'Lump-sum Withdrawal Application Guide',
      '',
      '─────────────────────────────',
      '',
      '【申請の流れ / Application Process】',
      '',
      '1. 必要書類を準備する',
      '   - 年金加入期間証明書',
      '   - パスポートコピー',
      '   - 住民票除票',
      '   - 銀行口座情報',
      '',
      '2. 申請書を記入する',
      '   - このガイドを見ながら記入',
      '   - ローマ字で記入',
      '',
      '3. 書類を郵送する',
      '   - 必要な書類 вместе with the application',
      '   - 年金機構に郵送',
      '',
      '─────────────────────────────',
      '',
      '【注意事項 / Notes】',
      '',
      '・出国後2年以内に申請してください',
      '・Apply within 2 years of leaving Japan',
      '',
      '・書類は鮮明にコピーを撮ってください',
      '・Make clear copies of documents',
    ],
    en: [
      'Lump-sum Withdrawal Application Guide',
      '',
      '─────────────────────────────',
      '',
      '【Application Process】',
      '',
      '1. Prepare required documents',
      '   - Pension enrollment certificate',
      '   - Passport copy',
      '   - Certificate of record removal',
      '   - Bank account information',
      '',
      '2. Fill out the application form',
      '   - Fill out using this guide',
      '   - Write in Roman letters',
      '',
      '3. Mail the documents',
      '   - Submit required documents with application',
      '   - Mail to Japan Pension Service',
      '',
      '─────────────────────────────',
      '',
      '【Notes】',
      '',
      '・Apply within 2 years of leaving Japan',
      '・Make clear copies of documents',
    ],
  };

  return translations[locale] || translations.en;
}
