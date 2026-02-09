import { Metadata } from 'next';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ブログ - 脱退一時金の最新情報 | NenkinBack',
  description:
    '脱退一時金に関する最新情報、申請のコツ、よくある質問への回答など、役立つ記事を多言語で提供しています。',
};

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  locale: string;
}

// Sample blog posts (in production, fetch from CMS or database)
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '脱退一時金の申請方法：完全ガイド2026年版',
    excerpt:
      '日本を離れる外国人労働者が知っておくべき脱退一時金の申請手順を、ステップバイステップで解説します。',
    date: '2026-01-15',
    readTime: '8分',
    category: 'ガイド',
    locale: 'ja',
  },
  {
    id: '2',
    title: 'いくら戻る？脱退一時金の計算方法',
    excerpt:
      '加入期間と給与額から、実際に受け取れる脱退一時金の金額を計算する方法を詳しく説明します。',
    date: '2026-01-10',
    readTime: '6分',
    category: '計算',
    locale: 'ja',
  },
  {
    id: '3',
    title: '必要書類チェックリスト：申請前に確認しよう',
    excerpt:
      '脱退一時金の申請に必要な書類を一覧で紹介。準備漏れを防ぎ、スムーズな申請を実現しましょう。',
    date: '2026-01-05',
    readTime: '5分',
    category: '書類',
    locale: 'ja',
  },
  {
    id: '4',
    title: 'よくある失敗例と対策：申請却下を避けるために',
    excerpt:
      '脱退一時金の申請でよくある失敗例と、それを避けるための具体的な対策を紹介します。',
    date: '2025-12-28',
    readTime: '7分',
    category: 'トラブル対策',
    locale: 'ja',
  },
  {
    id: '5',
    title: '帰国後の手続き：2年以内に申請する理由',
    excerpt:
      'なぜ出国から2年以内に申請する必要があるのか、期限を過ぎるとどうなるのかを解説します。',
    date: '2025-12-20',
    readTime: '4分',
    category: '期限',
    locale: 'ja',
  },
  {
    id: '6',
    title: '国別ガイド：ベトナム人向け脱退一時金申請',
    excerpt:
      'ベトナムから日本に来て働いた方向けの、脱退一時金申請の特別なポイントを紹介します。',
    date: '2025-12-15',
    readTime: '6分',
    category: '国別ガイド',
    locale: 'ja',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <div className="max-w-6xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              ブログ・お役立ち情報
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              脱退一時金に関する最新情報、申請のコツ、よくある質問への回答など、
              役立つ記事を多言語で提供しています。
            </p>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/ja/blog/${post.id}`}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
              >
                {/* Category Badge */}
                <div className="p-4 pb-0">
                  <span className="inline-block px-3 py-1 bg-blue-50 text-nenkin text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h2 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-nenkin transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Coming Soon */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-white rounded-xl shadow-sm p-8">
              <p className="text-gray-600 mb-2">
                📝 新しい記事を毎週追加しています
              </p>
              <p className="text-sm text-gray-500">
                14言語での記事も順次公開予定です
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </div>
  );
}
