'use client';

import { useTranslations } from 'next-intl';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';

export default function TermsPage() {
  const t = useTranslations('terms');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <div className="max-w-lg mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            利用規約
          </h1>

          <div className="bg-white rounded-xl p-6 shadow-sm space-y-4 text-sm text-gray-600">
            <section>
              <h2 className="font-bold text-gray-800 mb-2">第1条（適用）</h2>
              <p>本利用規約は、本サービスの提供条件及び利用に関する事項を定めるものです。</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">第2条（サービスの内容）</h2>
              <p>本サービスは、脱退一時金の申請を希望する外国人の方を支援する情報提供サービスです。</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">第3条（免責事項）</h2>
              <p>本サービスを通じて提供される情報は、日本年金機構の公式情報を基に作成されていますが、正式な判定は年金機構が行います。</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">第4条（著作権）</h2>
              <p>本サービスに掲載される情報の著作権は、本サービスに帰属します。</p>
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
