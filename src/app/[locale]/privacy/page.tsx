'use client';

import { useTranslations } from 'next-intl';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';

export default function PrivacyPage() {
  const t = useTranslations('privacy');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <div className="max-w-lg mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            プライバシーポリシー
          </h1>

          <div className="bg-white rounded-xl p-6 shadow-sm space-y-4 text-sm text-gray-600">
            <section>
              <h2 className="font-bold text-gray-800 mb-2">1. 個人情報の収集</h2>
              <p>本サービスでは、サービスの提供に必要な範囲内で個人情報を収集場合があります。</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">2. 個人情報の利用</h2>
              <p>収集した個人情報は、サービス提供及びユーザーサポートの目的でのみ利用します。</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">3. 第三者への提供</h2>
              <p>法令に基づく場合を除き、個人情報を第三者に提供することはございません。</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">4. 安全管理措置</h2>
              <p>個人情報を適切に管理し、漏洩等の防止に努めます。</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">5. お問い合わせ</h2>
              <p>個人情報に関するご質問は、联系我们ページからお問い合わせください。</p>
            </section>
          </div>
        </div>
      </main>

      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </div>
  );
}
