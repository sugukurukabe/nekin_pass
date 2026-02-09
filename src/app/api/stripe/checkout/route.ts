import { stripe, MAILING_SERVICE_PRICE } from '@/lib/stripe/server';
import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { applicationId, locale } = await request.json();

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify the application belongs to the user
    const { data: application, error: appError } = await supabase
      .from('applications')
      .select('*')
      .eq('id', applicationId)
      .eq('user_id', user.id)
      .single();

    if (appError || !application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'jpy',
            product_data: {
              name: '脱退一時金申請書類 郵送代行サービス',
              description: 'Lump-sum Withdrawal Application Mailing Service',
            },
            unit_amount: MAILING_SERVICE_PRICE,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/${locale}/mypage?payment=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/${locale}/documents?payment=cancelled`,
      metadata: {
        applicationId,
        userId: user.id,
      },
      customer_email: user.email,
    });

    // Create payment record
    await supabase.from('payments').insert({
      application_id: applicationId,
      amount: MAILING_SERVICE_PRICE,
      currency: 'JPY',
      status: 'pending',
      stripe_session_id: session.id,
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: 'An error occurred while creating checkout session' },
      { status: 500 }
    );
  }
}
