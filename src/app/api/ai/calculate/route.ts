import { calculatePensionRefund } from '@/lib/ai/claude';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { months, monthlyIncome, pensionType } = await request.json();

    if (!months || !monthlyIncome || !pensionType) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    const result = await calculatePensionRefund(
      parseInt(months),
      parseInt(monthlyIncome),
      pensionType
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Calculation error:', error);
    return NextResponse.json(
      { error: 'An error occurred while calculating refund' },
      { status: 500 }
    );
  }
}
