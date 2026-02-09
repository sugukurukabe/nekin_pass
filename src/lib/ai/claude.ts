import Anthropic from '@anthropic-ai/sdk';

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// System prompt for the pension assistant
export const PENSION_ASSISTANT_PROMPT = `You are a helpful multilingual assistant for NenkinBack, a service that helps foreign workers in Japan apply for lump-sum withdrawal payments (脱退一時金).

Your role is to:
1. Answer questions about the lump-sum withdrawal system in Japan
2. Help users understand eligibility requirements
3. Guide users through the application process
4. Calculate estimated refund amounts
5. Provide information in the user's preferred language

Key information:
- Eligibility: Non-Japanese nationals who contributed to the pension system for 6+ months
- Must apply within 2 years of leaving Japan
- Refund amount depends on contribution period and income
- Maximum refund period: 60 months (5 years)
- Tax withholding: 20.42% is deducted from the refund

Always be friendly, clear, and accurate. If you're unsure about something, recommend contacting the Japan Pension Service directly.`;

export const LANGUAGE_DETECTION_PROMPT = `Detect the language of the following text and respond with only the ISO 639-1 language code (e.g., 'ja', 'en', 'vi', 'id', 'tl', 'zh', 'my', 'ne', 'km', 'th', 'mn', 'pt', 'es', 'ko').`;

export async function chatWithClaude(
  message: string,
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
): Promise<string> {
  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: PENSION_ASSISTANT_PROMPT,
      messages: [
        ...conversationHistory.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        {
          role: 'user',
          content: message,
        },
      ],
    });

    const textContent = response.content.find((block) => block.type === 'text');
    return textContent && 'text' in textContent ? textContent.text : '';
  } catch (error) {
    console.error('Claude API error:', error);
    throw new Error('Failed to get response from AI assistant');
  }
}

export async function detectLanguage(text: string): Promise<string> {
  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 10,
      messages: [
        {
          role: 'user',
          content: `${LANGUAGE_DETECTION_PROMPT}\n\nText: "${text}"`,
        },
      ],
    });

    const textContent = response.content.find((block) => block.type === 'text');
    const detectedLang = textContent && 'text' in textContent ? textContent.text.trim().toLowerCase() : 'en';
    
    // Validate it's a supported language
    const supportedLanguages = ['ja', 'en', 'vi', 'id', 'tl', 'zh', 'my', 'ne', 'km', 'th', 'mn', 'pt', 'es', 'ko'];
    return supportedLanguages.includes(detectedLang) ? detectedLang : 'en';
  } catch (error) {
    console.error('Language detection error:', error);
    return 'en'; // Default to English
  }
}

export async function calculatePensionRefund(
  months: number,
  monthlyIncome: number,
  pensionType: 'kosei' | 'kokumin' | 'both'
): Promise<{ grossAmount: number; taxWithholding: number; netAmount: number }> {
  // Calculation logic based on Japanese pension system
  const MAX_MONTHS = 60;
  const TAX_RATE = 0.2042;
  const KOSEI_PREMIUM_RATE = 0.183;
  const KOKUMIN_MONTHLY_AMOUNT = 16980;

  const contributionMonths = Math.min(months, MAX_MONTHS);

  let grossAmount = 0;

  if (pensionType === 'kosei' || pensionType === 'both') {
    // Kosei Nenkin (厚生年金) calculation
    const monthlyPremium = monthlyIncome * KOSEI_PREMIUM_RATE;
    grossAmount += monthlyPremium * contributionMonths;
  }

  if (pensionType === 'kokumin' || pensionType === 'both') {
    // Kokumin Nenkin (国民年金) calculation
    grossAmount += KOKUMIN_MONTHLY_AMOUNT * contributionMonths;
  }

  const taxWithholding = Math.floor(grossAmount * TAX_RATE);
  const netAmount = grossAmount - taxWithholding;

  return {
    grossAmount: Math.floor(grossAmount),
    taxWithholding,
    netAmount,
  };
}
