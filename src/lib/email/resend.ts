import { Resend } from 'resend';

export const resend = new Resend(process.env.RESEND_API_KEY);

export const FROM_EMAIL = 'NenkinBack <noreply@nenkinback.com>';

// Email templates
export const emailTemplates = {
  welcome: {
    ja: {
      subject: 'NenkinBackへようこそ',
      html: (name: string) => `
        <h1>ようこそ、${name}様</h1>
        <p>NenkinBackへのご登録ありがとうございます。</p>
        <p>脱退一時金の申請をスムーズに進めるお手伝いをさせていただきます。</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/ja/mypage">マイページへ</a></p>
      `,
    },
    en: {
      subject: 'Welcome to NenkinBack',
      html: (name: string) => `
        <h1>Welcome, ${name}!</h1>
        <p>Thank you for registering with NenkinBack.</p>
        <p>We're here to help you with your lump-sum withdrawal application.</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/en/mypage">Go to My Page</a></p>
      `,
    },
  },
  applicationSubmitted: {
    ja: {
      subject: '申請書類の提出が完了しました',
      html: (name: string, applicationId: string) => `
        <h1>${name}様</h1>
        <p>脱退一時金の申請書類の提出が完了しました。</p>
        <p>申請ID: ${applicationId}</p>
        <p>審査には通常2〜3ヶ月かかります。進捗状況はマイページでご確認いただけます。</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/ja/mypage">マイページで確認</a></p>
      `,
    },
    en: {
      subject: 'Application Submitted Successfully',
      html: (name: string, applicationId: string) => `
        <h1>Dear ${name},</h1>
        <p>Your lump-sum withdrawal application has been submitted successfully.</p>
        <p>Application ID: ${applicationId}</p>
        <p>The review process typically takes 2-3 months. You can check the status on your My Page.</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/en/mypage">Check My Page</a></p>
      `,
    },
  },
  paymentConfirmed: {
    ja: {
      subject: '郵送代行サービスのお支払いが完了しました',
      html: (name: string, amount: number) => `
        <h1>${name}様</h1>
        <p>郵送代行サービスのお支払い（¥${amount.toLocaleString()}）が完了しました。</p>
        <p>書類の郵送準備を開始いたします。発送完了後、追跡番号をお知らせいたします。</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/ja/mypage">マイページで確認</a></p>
      `,
    },
    en: {
      subject: 'Payment Confirmed - Mailing Service',
      html: (name: string, amount: number) => `
        <h1>Dear ${name},</h1>
        <p>Your payment (¥${amount.toLocaleString()}) for the mailing service has been confirmed.</p>
        <p>We will start preparing your documents for mailing. You will receive a tracking number once shipped.</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/en/mypage">Check My Page</a></p>
      `,
    },
  },
  statusUpdate: {
    ja: {
      subject: '申請状況が更新されました',
      html: (name: string, status: string, statusText: string) => `
        <h1>${name}様</h1>
        <p>脱退一時金申請の状況が更新されました。</p>
        <p>現在のステータス: <strong>${statusText}</strong></p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/ja/mypage">マイページで詳細を確認</a></p>
      `,
    },
    en: {
      subject: 'Application Status Updated',
      html: (name: string, status: string, statusText: string) => `
        <h1>Dear ${name},</h1>
        <p>Your lump-sum withdrawal application status has been updated.</p>
        <p>Current Status: <strong>${statusText}</strong></p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/en/mypage">Check My Page for details</a></p>
      `,
    },
  },
  reminderDeadline: {
    ja: {
      subject: '【重要】脱退一時金の申請期限が近づいています',
      html: (name: string, daysLeft: number) => `
        <h1>${name}様</h1>
        <p>脱退一時金の申請期限まで残り<strong>${daysLeft}日</strong>です。</p>
        <p>出国から2年以内に申請する必要があります。お早めに手続きを完了してください。</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/ja/mypage">今すぐ申請を進める</a></p>
      `,
    },
    en: {
      subject: '[IMPORTANT] Application Deadline Approaching',
      html: (name: string, daysLeft: number) => `
        <h1>Dear ${name},</h1>
        <p>You have <strong>${daysLeft} days</strong> left to apply for your lump-sum withdrawal.</p>
        <p>Applications must be submitted within 2 years of leaving Japan. Please complete your application soon.</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/en/mypage">Continue Application Now</a></p>
      `,
    },
  },
};
