'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  FileText,
  CheckCircle,
  User,
  Menu,
  X,
  LogOut,
  Settings,
  Globe,
  HelpCircle,
  ClipboardList,
} from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { useToast } from './Toast';
import { cn } from '@/lib/utils';

interface MobileNavItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}

export function MobileBottomNav() {
  const t = useTranslations('navigation');
  const locale = useLocale();
  const pathname = usePathname();
  const { showToast } = useToast();

  const navItems: MobileNavItem[] = [
    { href: `/${locale}`, icon: <Home className="w-5 h-5" />, label: t('home') },
    {
      href: `/${locale}/eligibility`,
      icon: <CheckCircle className="w-5 h-5" />,
      label: t('eligibility'),
    },
    {
      href: `/${locale}/documents`,
      icon: <FileText className="w-5 h-5" />,
      label: t('documents'),
      badge: 3,
    },
    {
      href: `/${locale}/faq`,
      icon: <HelpCircle className="w-5 h-5" />,
      label: t('faq'),
    },
    {
      href: `/${locale}/requirements`,
      icon: <ClipboardList className="w-5 h-5" />,
      label: t('requirements'),
    },
    { href: `/${locale}/mypage`, icon: <User className="w-5 h-5" />, label: t('mypage') },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-pb"
      role="navigation"
      aria-label="メインナビゲーション"
    >
      <ul className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors',
                  isActive
                    ? 'text-nenkin'
                    : 'text-gray-500 hover:text-gray-700'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// ハンバーガーメニュー + サイドバー
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const t = useTranslations('navigation');
  const toast = useTranslations('toast');
  const locale = useLocale();
  const pathname = usePathname();
  const { showToast } = useToast();

  const menuItems = [
    { href: `/${locale}`, icon: <Home />, label: t('home'), show: true },
    {
      href: `/${locale}/eligibility`,
      icon: <CheckCircle />,
      label: t('eligibility'),
      show: true,
    },
    {
      href: `/${locale}/documents`,
      icon: <FileText />,
      label: t('documents'),
      show: true,
    },
    {
      href: `/${locale}/faq`,
      icon: <HelpCircle />,
      label: t('faq'),
      show: true,
    },
    {
      href: `/${locale}/requirements`,
      icon: <ClipboardList />,
      label: t('requirements'),
      show: true,
    },
    { href: `/${locale}/mypage`, icon: <User />, label: t('mypage'), show: true },
    { href: '#settings', icon: <Settings />, label: t('settings'), show: false },
    { href: '#language', icon: <Globe />, label: t('language'), show: true },
  ];

  const handleLogout = useCallback(() => {
    showToast(toast('loggedOut'), 'success');
    onClose();
  }, [showToast, toast, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* バックドロップ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* サイドバー */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 shadow-xl"
            role="dialog"
            aria-label={t('menu')}
          >
            {/* ヘッダー */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-bold text-lg">{t('menu')}</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label={t('closeMenu')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* メニューアイテム */}
            <nav className="p-4">
              <ul className="space-y-2">
                {menuItems.map((item) => {
                  if (!item.show) return null;
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                          isActive
                            ? 'bg-nenkin text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        )}
                      >
                        {item.icon}
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* ログアウトボタン */}
              <div className="mt-8 pt-4 border-t">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">ログアウト</span>
                </button>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ハンバーガーメニュートリガー
interface MenuButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

export function MenuButton({ onClick, isOpen }: MenuButtonProps) {
  return (
    <button
      onClick={onClick}
      className="relative w-10 h-10 flex items-center justify-center"
      aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
      aria-expanded={isOpen}
      aria-controls="sidebar"
    >
      <div className="relative w-5 h-5">
        <span
          className={cn(
            'absolute left-0 w-full h-0.5 bg-gray-700 transition-all duration-300',
            isOpen ? 'top-2 rotate-45' : 'top-0'
          )}
        />
        <span
          className={cn(
            'absolute left-0 w-full h-0.5 bg-gray-700 transition-all duration-300',
            isOpen ? 'opacity-0' : 'top-2'
          )}
        />
        <span
          className={cn(
            'absolute left-0 w-full h-0.5 bg-gray-700 transition-all duration-300',
            isOpen ? 'top-2 -rotate-45' : 'top-4'
          )}
        />
      </div>
    </button>
  );
}

// モバイルヘッダー
interface MobileHeaderProps {
  title: string;
  showMenu?: boolean;
  showBack?: boolean;
  onBack?: () => void;
}

export function MobileHeader({
  title,
  showMenu = true,
  showBack = false,
  onBack,
}: MobileHeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-200 z-30 flex items-center px-4 safe-area-pt">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            {showBack && (
              <button
                onClick={onBack}
                className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="戻る"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}
            <h1 className="font-bold text-lg truncate">{title}</h1>
          </div>

          {showMenu && (
            <MenuButton onClick={() => setSidebarOpen(true)} isOpen={sidebarOpen} />
          )}
        </div>
      </header>

      {/* ヘッダー分のマージン */}
      <div className="h-14" />

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}

// デスクトップヘッダー
export function DesktopHeader() {
  const t = useTranslations('navigation');
  const locale = useLocale();
  const pathname = usePathname();

  const navItems = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/eligibility`, label: t('eligibility') },
    { href: `/${locale}/documents`, label: t('documents') },
    { href: `/${locale}/faq`, label: t('faq') },
    { href: `/${locale}/requirements`, label: t('requirements') },
    { href: `/${locale}/mypage`, label: t('mypage') },
  ];

  return (
    <header className="hidden md:flex items-center justify-between px-8 py-4 bg-white border-b border-gray-200">
      <Link href={`/${locale}`} className="font-bold text-xl text-nenkin">
        NenkinBack
      </Link>

      <nav className="flex items-center gap-8">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'font-medium transition-colors',
                isActive ? 'text-nenkin' : 'text-gray-600 hover:text-nenkin'
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm">
          ログイン
        </Button>
        <Button size="sm">
          新規登録
        </Button>
      </div>
    </header>
  );
}
