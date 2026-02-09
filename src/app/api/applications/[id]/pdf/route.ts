import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get application data
    const { data: application, error } = await supabase
      .from('applications')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (error || !application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    // Generate PDF with user data
    const pdfBytes = await generateApplicationPDF(application);

    return new NextResponse(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="application_${id}.pdf"`,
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

async function generateApplicationPDF(application: any): Promise<Uint8Array> {
  // Create a new PDF document
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // A4 size
  const { width, height } = page.getSize();

  // Embed fonts
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const fontSize = 12;
  const titleSize = 18;
  let yPosition = height - 50;

  // Title
  page.drawText('脱退一時金裁定請求書', {
    x: 50,
    y: yPosition,
    size: titleSize,
    font: fontBold,
    color: rgb(0, 0, 0),
  });
  page.drawText('Lump-sum Withdrawal Application Form', {
    x: 50,
    y: yPosition - 25,
    size: 10,
    font: font,
    color: rgb(0.3, 0.3, 0.3),
  });

  yPosition -= 60;

  // Section 1: Personal Information
  page.drawText('1. 申請人情報 / Applicant Information', {
    x: 50,
    y: yPosition,
    size: fontSize,
    font: fontBold,
  });
  yPosition -= 25;

  // Name
  page.drawText(`氏名（ローマ字）/ Name: ${application.name_english || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`氏名（漢字）/ Name (Kanji): ${application.name_kanji || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`氏名（カナ）/ Name (Kana): ${application.name_kana || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  // Date of Birth
  const dob = application.date_of_birth
    ? new Date(application.date_of_birth).toLocaleDateString('ja-JP')
    : '';
  page.drawText(`生年月日 / Date of Birth: ${dob}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  // Gender
  page.drawText(`性別 / Gender: ${application.gender || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 30;

  // Section 2: Nationality & Address
  page.drawText('2. 国籍・住所 / Nationality & Address', {
    x: 50,
    y: yPosition,
    size: fontSize,
    font: fontBold,
  });
  yPosition -= 25;

  page.drawText(`国籍 / Nationality: ${application.nationality_country || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`パスポート番号 / Passport No.: ${application.passport_number || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`住所 / Address: ${application.address_line1 || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  if (application.address_line2) {
    page.drawText(`${application.address_line2}`, {
      x: 70,
      y: yPosition,
      size: fontSize,
      font: font,
    });
    yPosition -= 20;
  }

  page.drawText(`郵便番号 / Postal Code: ${application.address_postal || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 30;

  // Section 3: Pension Information
  page.drawText('3. 年金加入情報 / Pension Enrollment Information', {
    x: 50,
    y: yPosition,
    size: fontSize,
    font: fontBold,
  });
  yPosition -= 25;

  page.drawText(`年金番号 / Pension Number: ${application.pension_number || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`年金種類 / Pension Type: ${application.pension_type || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`加入月数 / Contribution Months: ${application.contribution_months || ''} ヶ月`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 30;

  // Section 4: Departure Information
  page.drawText('4. 帰国情報 / Departure Information', {
    x: 50,
    y: yPosition,
    size: fontSize,
    font: fontBold,
  });
  yPosition -= 25;

  const entryDate = application.japan_entry_date
    ? new Date(application.japan_entry_date).toLocaleDateString('ja-JP')
    : '';
  page.drawText(`入国日 / Entry Date: ${entryDate}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  const exitDate = application.japan_exit_date
    ? new Date(application.japan_exit_date).toLocaleDateString('ja-JP')
    : '';
  page.drawText(`出国日 / Exit Date: ${exitDate}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 30;

  // Section 5: Bank Information
  page.drawText('5. 受取口座情報 / Bank Account Information', {
    x: 50,
    y: yPosition,
    size: fontSize,
    font: fontBold,
  });
  yPosition -= 25;

  page.drawText(`銀行名 / Bank Name: ${application.bank_name || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`支店名 / Branch Name: ${application.bank_branch || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`口座番号 / Account Number: ${application.bank_account_number || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  page.drawText(`名義人 / Account Holder: ${application.bank_account_holder || ''}`, {
    x: 70,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  if (application.bank_swift_code) {
    page.drawText(`SWIFT Code: ${application.bank_swift_code}`, {
      x: 70,
      y: yPosition,
      size: fontSize,
      font: font,
    });
    yPosition -= 20;
  }

  yPosition -= 30;

  // Footer
  page.drawText('以上、相違ありません。', {
    x: 50,
    y: yPosition,
    size: fontSize,
    font: font,
  });
  yPosition -= 20;

  const today = new Date().toLocaleDateString('ja-JP');
  page.drawText(`記入日 / Date: ${today}`, {
    x: 50,
    y: yPosition,
    size: fontSize,
    font: font,
  });

  // Serialize the PDF
  return await pdfDoc.save();
}
