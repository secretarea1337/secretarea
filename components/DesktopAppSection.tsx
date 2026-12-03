import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../src/contexts/LanguageContext';
import Icon from './Icon';

export const DESKTOP_RELEASES = {
  windows: 'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea.exe',
  linuxDeb: 'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-linux-amd64.deb',
  linuxAppImage: 'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-linux-x86_64.AppImage',
  macAppleSilicon: 'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-macOS-AppleSilicon.dmg',
  macIntel: 'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-macOS-Intel.dmg',
} as const;

interface DesktopAppSectionProps {
  variant?: 'home' | 'detail';
  className?: string;
}

const DesktopAppSection: React.FC<DesktopAppSectionProps> = ({
  variant = 'home',
  className = '',
}) => {
  const { dir, t } = useLanguage();
  const isHome = variant === 'home';
  const [imgError, setImgError] = useState(false);

  return (
    <section
      dir={dir}
      className={`w-full relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-purple-500/25 bg-white dark:bg-[#090c18] shadow-xl dark:shadow-2xl transition-colors duration-300 ${
        isHome ? 'my-8 sm:my-12' : ''
      } ${className}`}
      aria-label={t('SecretArea Desktop')}
    >
      {/* Background Ambient Layers (Light & Dark with Purple & Gold accents) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-purple-50/60 dark:from-[#070913] dark:via-[#0d1020] dark:to-purple-950/30 transition-colors duration-300" />
        <div className="absolute -top-24 -end-24 w-72 h-72 sm:w-96 sm:h-96 bg-purple-600/10 dark:bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -start-24 w-72 h-72 sm:w-96 sm:h-96 bg-amber-500/10 dark:bg-amber-500/15 rounded-full blur-3xl" />
      </div>

      <div
        className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 ${
          isHome ? 'p-6 sm:p-10 lg:p-14 xl:p-16' : 'p-5 sm:p-8 lg:p-10'
        }`}
      >
        {/* Artwork Stage (Top on mobile/tablet, Right/End on laptop) */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-[300px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-full flex items-center justify-center group">
            <div
              className="absolute inset-4 rounded-full blur-2xl opacity-60 dark:opacity-80 pointer-events-none transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.25) 0%, rgba(245, 158, 11, 0.16) 45%, transparent 75%)',
              }}
            />
            {!imgError ? (
              <img
                src="/images/desktop_app.png"
                alt={t('SecretArea Desktop')}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="relative z-10 w-full h-auto max-h-[260px] sm:max-h-[320px] lg:max-h-[380px] object-contain select-none drop-shadow-[0_14px_28px_rgba(15,23,42,0.22)] dark:drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="relative z-10 aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-purple-950 via-slate-950 to-amber-950/60 flex flex-col items-center justify-center gap-3 p-6 text-center border border-purple-500/20">
                <Icon name="Monitor" size={48} className="text-amber-400" />
                <span className="text-base font-black text-white">{t('SecretArea Desktop')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Content & Platform Shortcuts (Bottom on mobile/tablet, Left/Start on laptop) */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col text-start space-y-4 sm:space-y-5">
          {/* Unboxed Eyebrow Kicker */}
          <div className="inline-flex items-center gap-2 text-purple-700 dark:text-amber-300 text-xs font-bold tracking-wide">
            <Icon name="Monitor" size={16} className="shrink-0" />
            <span>{t('SecretArea Desktop')}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-slate-600 dark:text-slate-300">
              {t('Windows')} · {t('Linux')} · {t('macOS')}
            </span>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-2">
            <h2
              className={`font-black text-slate-900 dark:text-white tracking-tight leading-[1.1] ${
                isHome ? 'text-2xl sm:text-4xl lg:text-5xl' : 'text-2xl sm:text-3xl lg:text-4xl'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {t('Your Games.')}{' '}
              <span className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-amber-500 dark:from-purple-400 dark:via-fuchsia-400 dark:to-amber-300 bg-clip-text text-transparent">
                {t('One Desktop Experience.')}
              </span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-2xl">
            {t(
              'Discover the next level of SecretArea with a dedicated desktop experience. Enjoy your gaming hub with powerful desktop tools, downloads, hardware monitoring, and more.'
            )}
          </p>

          {/* Primary CTA to /desktop */}
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              to="/desktop"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-600/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Icon name="Monitor" size={18} />
              <span>{t('Get SecretArea Desktop')}</span>
              <Icon name={dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'} size={17} />
            </Link>
          </div>

          {/* 3 OS Quick-Jump Cards -> /desktop?os=... */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {/* Windows */}
            <Link
              to="/desktop?os=windows"
              className="flex items-center justify-between gap-2.5 px-4 py-3 rounded-xl bg-slate-50 hover:bg-purple-500/10 dark:bg-slate-900/90 dark:hover:bg-purple-500/15 border border-slate-200 dark:border-white/10 hover:border-purple-500 dark:hover:border-amber-400/60 text-slate-900 dark:text-white shadow-sm hover:shadow-md transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <Icon name="Windows" size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-black truncate">{t('Windows')}</div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    {t('Installer (.exe)')}
                  </div>
                </div>
              </div>
              <Icon
                name={dir === 'rtl' ? 'ChevronLeft' : 'ChevronRight'}
                size={15}
                className="text-slate-400 group-hover:text-purple-500 dark:group-hover:text-amber-300 shrink-0"
              />
            </Link>

            {/* Linux */}
            <Link
              to="/desktop?os=linux"
              className="flex items-center justify-between gap-2.5 px-4 py-3 rounded-xl bg-slate-50 hover:bg-amber-500/10 dark:bg-slate-900/90 dark:hover:bg-amber-500/15 border border-slate-200 dark:border-white/10 hover:border-amber-500 dark:hover:border-amber-400/60 text-slate-900 dark:text-white shadow-sm hover:shadow-md transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <Icon name="Linux" size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-black truncate">{t('Linux')}</div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    {t('.deb & .AppImage')}
                  </div>
                </div>
              </div>
              <Icon
                name={dir === 'rtl' ? 'ChevronLeft' : 'ChevronRight'}
                size={15}
                className="text-slate-400 group-hover:text-amber-500 dark:group-hover:text-amber-300 shrink-0"
              />
            </Link>

            {/* macOS */}
            <Link
              to="/desktop?os=macos"
              className="flex items-center justify-between gap-2.5 px-4 py-3 rounded-xl bg-slate-50 hover:bg-purple-500/10 dark:bg-slate-900/90 dark:hover:bg-purple-500/15 border border-slate-200 dark:border-white/10 hover:border-purple-500 dark:hover:border-purple-400/60 text-slate-900 dark:text-white shadow-sm hover:shadow-md transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <Icon name="Apple" size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-black truncate">{t('macOS')}</div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    {t('Apple Silicon & Intel')}
                  </div>
                </div>
              </div>
              <Icon
                name={dir === 'rtl' ? 'ChevronLeft' : 'ChevronRight'}
                size={15}
                className="text-slate-400 group-hover:text-purple-500 dark:group-hover:text-purple-300 shrink-0"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesktopAppSection;
