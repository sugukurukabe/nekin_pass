'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Locale } from '@/i18n';

// FAQ項目IDのリスト
const faqItemIds = [
  'what',
  'deadline',
  'amount',
  'documents',
  'where',
  'language',
  'bank',
  'twice',
  'status',
  'timeline',
] as const;

export default function FAQPage() {
  const t = useTranslations('faq');
  const commonT = useTranslations('common');
  const locale = useLocale() as Locale;
  
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // 検索フィルタリング
  const filteredItems = faqItemIds.filter((id) => {
    if (!searchQuery) return true;
    const question = t(`items.${id}.question`).toLowerCase();
    const answer = t(`items.${id}.answer`).toLowerCase();
    const query = searchQuery.toLowerCase();
    return question.includes(query) || answer.includes(query);
  });

  const toggleItem = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <div className="max-w-lg mx-auto px-4 py-8">
          {/* タイトル */}
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            {t('title')}
          </h1>

          {/* 検索ボックス */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={t('searchPlaceholder') || commonT('search') || '検索'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nenkin focus:border-transparent"
            />
          </div>

          {/* FAQリスト */}
          <div className="space-y-3">
            {filteredItems.map((id) => {
              const isExpanded = expandedId === id;
              
              return (
                <motion.div
                  key={id}
                  initial={false}
                  className="bg-white rounded-xl shadow-sm overflow-hidden"
                >
                  {/* 質問部分（クリックで展開） */}
                  <button
                    onClick={() => toggleItem(id)}
                    className="w-full px-4 py-4 flex items-center justify-between text-left"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-nenkin font-bold text-sm mt-0.5">
                        Q.
                      </span>
                      <span className="font-medium text-gray-800">
                        {t(`items.${id}.question`)}
                      </span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>

                  {/* 回答部分（展開時に表示） */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pl-12 pr-4">
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {t(`items.${id}.answer`)}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* 検索結果がない場合 */}
          {filteredItems.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>一致する結果が見つかりません</p>
            </div>
          )}
        </div>
      </main>

      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </div>
  );
}
