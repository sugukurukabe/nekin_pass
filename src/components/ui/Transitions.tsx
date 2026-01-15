'use client';

import { ReactNode, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';

// ページトランジションProvider
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

// ページトランジションラッパー
interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${pathname}-${locale}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// フェードトランジション
export function FadeTransition({ children, className }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// スライドトランジション
interface SlideTransitionProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  className?: string;
}

export function SlideTransition({
  children,
  direction = 'up',
  className,
}: SlideTransitionProps) {
  const pathname = usePathname();

  const directions = {
    left: { x: 20, y: 0 },
    right: { x: -20, y: 0 },
    up: { x: 0, y: 20 },
    down: { x: 0, y: -20 },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, ...directions[direction] }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        exit={{ opacity: 0, ...directions[direction] }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// プライバシーポリシーモーダル
interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function PrivacyModal({ isOpen, onClose, title = 'プライバシーポリシー' }: PrivacyModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg md:max-h-[80vh] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-bold text-lg">{title}</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="閉じる"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="prose prose-sm max-w-none">
                <h3>1. 個人情報の収集</h3>
                <p>
                  当サービスは、ユーザーの皆様により良いサービスを提供するため、必要な範囲で個人情報を収集することがあります。
                </p>
                <h3>2. 個人情報の利用目的</h3>
                <p>
                  収集した個人情報は、サービス提供、用户サポート、改进サービス品质等の目的にのみ使用いたします。
                </p>
                <h3>3. 個人情報の安全管理</h3>
                <p>
                  当サービスは、ユーザーの個人情報を適切に管理し、不正アクセス、紛失、破壊、改ざん、漏洩等の防止に努めます。
                </p>
              </div>
            </div>
            <div className="p-4 border-t">
              <button
                onClick={onClose}
                className="w-full py-2 bg-nenkin text-white rounded-lg font-medium"
              >
                閉じる
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// 規約同意チェックボックス
interface TermsCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  showPrivacyModal: () => void;
}

export function TermsCheckbox({ checked, onChange, showPrivacyModal }: TermsCheckboxProps) {
  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 w-5 h-5 rounded border-gray-300 text-nenkin focus:ring-nenkin"
      />
      <span className="text-sm text-gray-600">
        '
        <button
          type="button"
          onClick={showPrivacyModal}
          className="text-nenkin underline hover:no-underline"
        >
          プライバシーポリシー
        </button>
        '
        に同意します
      </span>
    </label>
  );
}

// ローディング画面
export function LoadingScreen({ message = '読み込み中...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
        <div className="absolute inset-0 border-4 border-nenkin border-t-transparent rounded-full animate-spin" />
      </div>
      <p className="mt-4 text-gray-600 font-medium">{message}</p>
    </div>
  );
}

// 初回アクセス判定
export function useFirstMount() {
  const [isFirstMount, setIsFirstMount] = useState(true);

  useEffect(() => {
    setIsFirstMount(false);
  }, []);

  return isFirstMount;
}

// スクロール位置に基づくアニメーション
export function ScrollReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = (element: HTMLDivElement | null) => {
    if (element) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(element);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
