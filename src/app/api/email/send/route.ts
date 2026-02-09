import { resend, FROM_EMAIL, emailTemplates } from '@/lib/email/resend';
import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { to, templateType, locale = 'ja', data } = await request.json();

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get template
    const template = emailTemplates[templateType as keyof typeof emailTemplates];
    if (!template) {
      return NextResponse.json(
        { error: 'Invalid template type' },
        { status: 400 }
      );
    }

    const localeTemplate = template[locale as keyof typeof template];
    if (!localeTemplate) {
      return NextResponse.json(
        { error: 'Locale not supported' },
        { status: 400 }
      );
    }

    // Send email
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: localeTemplate.subject,
      html: localeTemplate.html(...(data || [])),
    });

    return NextResponse.json({ success: true, id: result.data?.id });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json(
      { error: 'An error occurred while sending email' },
      { status: 500 }
    );
  }
}
