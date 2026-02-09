import { Metadata } from 'next';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';
import { AdBanner, AdInArticle } from '@/components/ads/GoogleAdsense';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ブログ記事 | NenkinBack',
  description: '脱退一時金に関する詳しい情報をご覧ください。',
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id, locale } = await params;

  // In production, fetch from CMS or database
  const post = {
    id,
    title: '脱退一時金の申請方法：完全ガイド2026年版',
    date: '2026-01-15',
    readTime: '8分',
    category: 'ガイド',
    content: `
      <h2>脱退一時金とは？</h2>
      <p>脱退一時金は、日本の年金制度に加入していた外国人が帰国する際に、支払った年金保険料の一部を返還してもらえる制度です。</p>
      
      <h2>申請の条件</h2>
      <ul>
        <li>日本国籍を持たないこと</li>
        <li>6ヶ月以上年金に加入していたこと</li>
        <li>日本を出国してから2年以内であること</li>
        <li>年金を受給する資格期間を満たしていないこと</li>
      </ul>

      <h2>申請の流れ</h2>
      <ol>
        <li><strong>必要書類の準備</strong> - 年金手帳、パスポート、住民票除票、銀行口座情報など</li>
        <li><strong>申請書の記入</strong> - ローマ字で正確に記入してください</li>
        <li><strong>書類の郵送</strong> - 日本年金機構に国際郵便で送付</li>
        <li><strong>審査</strong> - 通常2〜3ヶ月かかります</li>
        <li><strong>入金</strong> - 指定した銀行口座に振り込まれます</li>
      </ol>

      <h2>注意点</h2>
      <p>申請期限は出国から2年以内です。期限を過ぎると申請できなくなりますので、早めに手続きを開始しましょう。</p>
      
      <h2>NenkinBackのサポート</h2>
      <p>NenkinBackでは、14言語対応で申請書類の作成から郵送代行まで、トータルサポートを提供しています。</p>
    `,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <article className="max-w-4xl mx-auto px-4 py-12">
          {/* Back Button */}
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-nenkin hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            ブログ一覧に戻る
          </Link>

          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-blue-50 text-nenkin text-sm font-medium rounded-full">
                {post.category}
              </span>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {post.title}
            </h1>

            {/* Share Button */}
            <button className="flex items-center gap-2 text-gray-600 hover:text-nenkin transition-colors">
              <Share2 className="w-4 h-4" />
              <span className="text-sm">シェア</span>
            </button>
          </header>

          {/* Ad Banner */}
          <AdBanner />

          {/* Content */}
          <div
            className="prose prose-lg max-w-none bg-white rounded-xl p-8 shadow-sm"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* In-Article Ad */}
          <AdInArticle />

          {/* Related Articles */}
          <div className="mt-12 bg-white rounded-xl p-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              関連記事
            </h3>
            <div className="space-y-3">
              <Link
                href={`/${locale}/blog/2`}
                className="block p-4 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <p className="font-medium text-gray-800 hover:text-nenkin">
                  いくら戻る？脱退一時金の計算方法
                </p>
                <p className="text-sm text-gray-500 mt-1">6分で読める</p>
              </Link>
              <Link
                href={`/${locale}/blog/3`}
                className="block p-4 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <p className="font-medium text-gray-800 hover:text-nenkin">
                  必要書類チェックリスト：申請前に確認しよう
                </p>
                <p className="text-sm text-gray-500 mt-1">5分で読める</p>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </div>
  );
}
