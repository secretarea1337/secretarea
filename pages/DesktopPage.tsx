import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../src/contexts/LanguageContext';
import Icon from '../components/Icon';
import {
  DESKTOP_CONTENT,
  DESKTOP_DOWNLOAD_URLS,
  OsKey,
  InstallStep,
} from '../src/data/desktopContent';

function detectClientOs(): OsKey {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = (navigator.userAgent || '').toLowerCase();
  const platform = ((navigator as any).userAgentData?.platform || navigator.platform || '').toLowerCase();
  const combined = `${ua} ${platform}`;
  if (combined.includes('mac') || combined.includes('darwin')) return 'macos';
  if (combined.includes('linux') && !combined.includes('android')) return 'linux';
  return 'windows';
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const StepList: React.FC<{
  steps: InstallStep[];
  accent: 'purple' | 'amber' | 'sky';
  copyLabel?: string;
  copiedLabel?: string;
}> = ({ steps, accent, copyLabel = 'Copy', copiedLabel = 'Copied' }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const badgeColors =
    accent === 'amber'
      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
      : accent === 'sky'
      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30'
      : 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30';

  const handleCopy = (cmd: string, idx: number) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(cmd).then(() => {
        setCopiedIndex(idx);
        setTimeout(() => setCopiedIndex(null), 1800);
      }).catch(() => {});
    }
  };

  return (
    <ol className="space-y-4">
      {steps.map((step, idx) => (
        <li
          key={idx}
          className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-[#0e1222]/90 border border-slate-200 dark:border-white/10 transition-colors"
        >
          <span
            className={`w-8 h-8 rounded-xl border flex items-center justify-center text-sm font-black tabular-nums shrink-0 mt-0.5 ${badgeColors}`}
          >
            {idx + 1}
          </span>
          <div className="min-w-0 flex-1 space-y-2 text-start">
            <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
              {step.title}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {step.description}
            </p>
            {step.command && (
              <div
                dir="ltr"
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950 text-amber-300 border border-purple-500/25 font-mono text-xs sm:text-sm overflow-x-auto"
              >
                <code className="whitespace-nowrap select-all">{step.command}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(step.command!, idx)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 text-purple-100 text-xs font-sans font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Icon name={copiedIndex === idx ? 'Check' : 'Copy'} size={13} />
                  <span>{copiedIndex === idx ? copiedLabel : copyLabel}</span>
                </button>
              </div>
            )}
            {step.tip && (
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5 pt-0.5">
                <Icon name="Info" size={14} className="text-amber-500 shrink-0 mt-0.5" />
                <span>{step.tip}</span>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};

const WindowsVisualDiagram: React.FC<{ title: string; caption: string }> = ({ title, caption }) => (
  <div className="rounded-2xl bg-slate-100/80 dark:bg-[#0b0f1d] border border-slate-200 dark:border-purple-500/20 p-5 space-y-4">
    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
      <span>{title}</span>
      <span className="text-amber-600 dark:text-amber-400 font-mono">SecretArea.exe</span>
    </div>
    <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 p-3.5 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
          <Icon name="Download" size={16} className="text-purple-500 shrink-0" />
          <span>1. Downloads</span>
        </div>
        <div className="rounded-lg bg-slate-100 dark:bg-slate-950 px-2.5 py-2 border border-slate-200 dark:border-white/5 flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-purple-600/20 text-purple-500 flex items-center justify-center shrink-0">
            <Icon name="Windows" size={13} />
          </div>
          <span className="text-[11px] font-mono text-slate-700 dark:text-slate-300 truncate">
            SecretArea.exe
          </span>
        </div>
      </div>

      <div className="rounded-xl bg-[#0c2d6b] text-white border border-sky-400/30 p-3.5 flex flex-col justify-between gap-2">
        <div className="text-[11px] font-bold leading-tight">
          2. Windows protected your PC
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-[10px] underline text-sky-200">More info</span>
          <span className="px-2 py-0.5 rounded bg-white text-[#0c2d6b] text-[10px] font-bold whitespace-nowrap">
            Run anyway
          </span>
        </div>
      </div>

      <div className="rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-amber-500/30 p-3.5 flex flex-col justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
          <Icon name="Monitor" size={16} className="text-amber-500 shrink-0" />
          <span>3. Setup Wizard</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div className="w-4/5 h-full bg-gradient-to-r from-purple-500 to-amber-400 rounded-full" />
        </div>
        <div className="flex justify-end">
          <span className="px-2 py-0.5 rounded bg-purple-600 text-white text-[10px] font-bold">
            Finish
          </span>
        </div>
      </div>
    </div>
    <p className="text-xs text-slate-500 dark:text-slate-400">{caption}</p>
  </div>
);

const LinuxVisualDiagram: React.FC = () => (
  <div dir="ltr" className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="rounded-2xl bg-slate-100/80 dark:bg-[#0b0f1d] border border-slate-200 dark:border-amber-500/20 p-4 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
        <span className="flex items-center gap-2">
          <Icon name="Package" size={16} className="text-amber-500" />
          Software Install (.deb)
        </span>
        <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">Ubuntu / Debian</span>
      </div>
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-3.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">SecretArea Desktop</div>
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
            SecretArea-linux-amd64.deb
          </div>
        </div>
        <span className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0">
          Install
        </span>
      </div>
    </div>

    <div className="rounded-2xl bg-slate-100/80 dark:bg-[#0b0f1d] border border-slate-200 dark:border-purple-500/20 p-4 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
        <span className="flex items-center gap-2">
          <Icon name="Settings" size={16} className="text-purple-500" />
          Properties · Permissions (.AppImage)
        </span>
        <span className="font-mono text-[11px] text-purple-600 dark:text-purple-400">chmod +x</span>
      </div>
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-3.5 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
          Allow executing file as program
        </span>
        <span className="w-10 h-5 rounded-full bg-purple-600 p-0.5 flex items-center justify-end shrink-0">
          <span className="w-4 h-4 rounded-full bg-amber-300 shadow-xs" />
        </span>
      </div>
    </div>
  </div>
);

const MacDmgVisualDiagram: React.FC<{ title: string; caption: string }> = ({ title, caption }) => (
  <div className="rounded-2xl bg-slate-100/80 dark:bg-[#0b0f1d] border border-slate-200 dark:border-purple-500/20 p-5 space-y-4">
    <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
      <span>{title}</span>
      <span className="font-mono text-purple-600 dark:text-purple-400">.dmg</span>
    </div>
    <div
      dir="ltr"
      className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-5 flex items-center justify-center gap-5 sm:gap-8"
    >
      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 via-purple-700 to-amber-500 p-0.5 shadow-lg shadow-purple-500/20">
          <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
            <Icon name="Wolf" size={38} />
          </div>
        </div>
        <span className="text-xs font-bold text-slate-800 dark:text-white">SecretArea</span>
      </div>

      <div className="flex flex-col items-center gap-1 text-amber-500">
        <Icon name="ArrowRight" size={26} />
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Drag
        </span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-600 dark:text-sky-400 flex items-center justify-center">
          <Icon name="Folder" size={34} />
        </div>
        <span className="text-xs font-bold text-slate-800 dark:text-white">Applications</span>
      </div>
    </div>
    <p className="text-xs text-slate-500 dark:text-slate-400">{caption}</p>
  </div>
);

const DesktopPage: React.FC = () => {
  const { language, dir } = useLanguage();
  const content = DESKTOP_CONTENT[language] || DESKTOP_CONTENT.en;
  const [searchParams] = useSearchParams();

  const detectedOs = useMemo(() => detectClientOs(), []);
  const osParam = searchParams.get('os')?.toLowerCase();
  const initialOs: OsKey =
    osParam === 'windows' || osParam === 'linux' || osParam === 'macos' ? osParam : detectedOs;

  const [activeOs, setActiveOs] = useState<OsKey>(initialOs);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    if (osParam === 'windows' || osParam === 'linux' || osParam === 'macos') {
      setActiveOs(osParam);
      const timer = setTimeout(() => {
        const el = document.getElementById('os-selection');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [osParam]);

  const scrollToSection = (id: string, selectOs?: OsKey) => {
    if (selectOs) {
      setActiveOs(selectOs);
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin.replace(/\/+$/, '')
      : 'https://secretarea.site';
  const canonicalUrl = `${origin}/desktop`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'SecretArea Desktop',
        operatingSystem: 'Windows 10, Windows 11, Linux, macOS',
        applicationCategory: 'GameApplication',
        url: canonicalUrl,
        downloadUrl: DESKTOP_DOWNLOAD_URLS.windows,
        softwareRequirements: '64-bit operating system',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: 'SecretArea',
          url: `${origin}/`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div
      dir={dir}
      className="min-h-screen w-full pt-20 sm:pt-24 pb-24 bg-slate-50 dark:bg-[#070913] text-slate-900 dark:text-slate-100 transition-colors duration-300"
    >
      <Helmet>
        <title>{content.seo.title}</title>
        <meta name="description" content={content.seo.description} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:site_name" content="Secret Area" />
        <meta property="og:title" content={content.seo.title} />
        <meta property="og:description" content={content.seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={`${origin}/images/desktop_app.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={content.seo.title} />
        <meta name="twitter:description" content={content.seo.description} />
        <meta name="twitter:image" content={`${origin}/images/desktop_app.png`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Top Subtle Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-amber-300 transition-colors"
        >
          <Icon name={dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft'} size={16} />
          <span>{content.nav.backHome}</span>
        </Link>
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-8 sm:py-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 end-0 w-[420px] h-[420px] rounded-full bg-purple-600/15 dark:bg-purple-600/20 blur-3xl" />
          <div className="absolute -bottom-32 start-0 w-[380px] h-[380px] rounded-full bg-amber-500/10 dark:bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-start">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-700 dark:text-amber-300">
                <Icon name="Monitor" size={16} className="shrink-0" />
                <span>{content.hero.kicker}</span>
              </div>

              <h1
                className="font-black tracking-tight text-slate-900 dark:text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {content.hero.title}{' '}
                <span className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-amber-500 dark:from-purple-400 dark:via-fuchsia-400 dark:to-amber-300 bg-clip-text text-transparent">
                  {content.hero.titleAccent}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {content.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('os-selection')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-600/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Icon name="Download" size={18} />
                  <span>{content.hero.primaryCta}</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('installation-faq')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Icon name="HelpCircle" size={18} className="text-amber-500" />
                  <span>{content.hero.secondaryCta}</span>
                </button>
              </div>

              {/* Quick OS Jump Row */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-3">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {content.hero.platformsLabel}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('os-selection', 'windows')}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 hover:border-purple-500 dark:hover:border-amber-400/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Icon name="Windows" size={16} className="text-sky-500" />
                    <span>{content.osSelector.tabs.windows.label}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('os-selection', 'linux')}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 hover:border-purple-500 dark:hover:border-amber-400/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Icon name="Linux" size={16} className="text-amber-500" />
                    <span>{content.osSelector.tabs.linux.label}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('os-selection', 'macos')}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 hover:border-purple-500 dark:hover:border-amber-400/60 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Icon name="Apple" size={16} className="text-purple-500 dark:text-purple-400" />
                    <span>{content.osSelector.tabs.macos.label}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Hero Artwork */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative flex items-center justify-center w-full">
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full blur-3xl opacity-70 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.28) 0%, rgba(245, 158, 11, 0.18) 50%, transparent 75%)',
                  }}
                />
                {!heroImgError ? (
                  <img
                    src="/images/desktop_app.png"
                    alt="SecretArea Desktop Application Artwork"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="relative z-10 w-[300px] sm:w-[400px] md:w-[450px] lg:w-full lg:max-w-[520px] h-[240px] sm:h-[320px] md:h-[360px] lg:h-[400px] object-contain mx-auto select-none drop-shadow-[0_20px_38px_rgba(15,23,42,0.28)] dark:drop-shadow-[0_22px_42px_rgba(0,0,0,0.65)]"
                  />
                ) : (
                  <div className="relative z-10 w-[300px] sm:w-[400px] h-[260px] rounded-2xl bg-gradient-to-br from-purple-950 via-slate-950 to-amber-950/60 flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <Icon name="Monitor" size={56} className="text-amber-400" />
                    <span className="text-lg font-black text-white">SecretArea Desktop</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3-Column Feature Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 sm:mt-14">
            {content.hero.highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-[#0d1020]/90 border border-slate-200 dark:border-white/10 space-y-1.5 text-start"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <span className="text-xs font-mono font-bold text-purple-600 dark:text-amber-400 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{item.label}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OS SELECTION & INSTALLATION GUIDES */}
      <section id="os-selection" className="scroll-mt-24 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2 text-start">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {content.osSelector.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {content.osSelector.subheading}
            </p>
          </div>

          {/* 3-Tab Operating System Switcher */}
          <div
            role="tablist"
            aria-label={content.osSelector.heading}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-2 rounded-2xl bg-slate-200/70 dark:bg-[#0d1020] border border-slate-300/60 dark:border-white/10"
          >
            {(['windows', 'linux', 'macos'] as OsKey[]).map((osKey) => {
              const isSelected = activeOs === osKey;
              const isDetected = detectedOs === osKey;
              const tabInfo = content.osSelector.tabs[osKey];
              const iconName =
                osKey === 'windows' ? 'Windows' : osKey === 'linux' ? 'Linux' : 'Apple';

              return (
                <button
                  key={osKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveOs(osKey)}
                  className={`relative flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-start transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-gradient-to-r dark:from-purple-900/60 dark:to-amber-900/30 text-slate-900 dark:text-white border border-purple-500/40 dark:border-amber-400/50 shadow-md'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-300/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Icon name={iconName} size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-bold truncate">
                        {tabInfo.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {tabInfo.subtitle}
                      </div>
                    </div>
                  </div>
                  {isDetected && (
                    <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-300 whitespace-nowrap shrink-0">
                      {content.osSelector.detectedBadge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active OS Content Panel */}
          <AnimatePresence mode="wait">
            {activeOs === 'windows' && (
              <motion.div
                key="windows"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="rounded-3xl bg-white dark:bg-[#0d1020] border border-slate-200 dark:border-purple-500/20 p-6 sm:p-8 lg:p-10 space-y-8 shadow-sm"
              >
                {/* Download Header Card */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/10">
                  <div className="space-y-2 text-start">
                    <div className="text-xs font-semibold text-purple-600 dark:text-amber-300">
                      {content.windows.badge}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                      {content.windows.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
                      {content.windows.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                      <span className="font-mono">{content.windows.fileLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{content.windows.compatibility}</span>
                    </div>
                  </div>

                  <a
                    href={DESKTOP_DOWNLOAD_URLS.windows}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-600/25 transition-all hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <Icon name="Windows" size={20} />
                    <span>{content.windows.downloadBtn}</span>
                    <Icon name="Download" size={18} />
                  </a>
                </div>

                {/* Steps + Visual */}
                <div className="space-y-6">
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white text-start">
                    {content.windows.stepsHeading}
                  </h4>

                  <WindowsVisualDiagram
                    title={content.windows.visualTitle}
                    caption={content.windows.visualCaption}
                  />

                  <StepList steps={content.windows.steps} accent="purple" />
                </div>

                {/* Common Warning & Troubleshooting */}
                <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-5 sm:p-6 space-y-3 text-start">
                  <div className="flex items-center gap-2.5 text-base font-bold text-amber-800 dark:text-amber-300">
                    <Icon name="AlertTriangle" size={20} className="shrink-0" />
                    <span>{content.windows.warningTitle}</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {content.windows.warningBody}
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc ps-5">
                    {content.windows.warningSteps.map((ws, i) => (
                      <li key={i}>{ws}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeOs === 'linux' && (
              <motion.div
                key="linux"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="rounded-3xl bg-white dark:bg-[#0d1020] border border-slate-200 dark:border-purple-500/20 p-6 sm:p-8 lg:p-10 space-y-8 shadow-sm"
              >
                {/* Header */}
                <div className="space-y-2 pb-6 border-b border-slate-200 dark:border-white/10 text-start">
                  <div className="text-xs font-semibold text-purple-600 dark:text-amber-300">
                    {content.linux.badge}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    {content.linux.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
                    {content.linux.subtitle}
                  </p>
                </div>

                {/* Linux Visual Overview */}
                <LinuxVisualDiagram />

                {/* Two Options Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* DEB Option */}
                  <div className="rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-amber-500/25 p-5 sm:p-6 space-y-6 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div className="space-y-2 text-start">
                        <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                          {content.linux.deb.compatibility}
                        </div>
                        <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                          {content.linux.deb.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {content.linux.deb.description}
                        </p>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {content.linux.deb.fileLabel}
                        </div>
                      </div>

                      <a
                        href={DESKTOP_DOWNLOAD_URLS.linuxDeb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition-all active:scale-[0.98] whitespace-nowrap"
                      >
                        <Icon name="Linux" size={18} />
                        <span>{content.linux.deb.downloadBtn}</span>
                        <Icon name="Download" size={17} />
                      </a>

                      <div className="space-y-3 pt-2">
                        <h5 className="text-base font-bold text-slate-900 dark:text-white text-start">
                          {content.linux.deb.stepsHeading}
                        </h5>
                        <StepList
                          steps={content.linux.deb.steps}
                          accent="amber"
                          copyLabel={content.linux.copyLabel}
                          copiedLabel={content.linux.copiedLabel}
                        />
                      </div>
                    </div>

                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-4 space-y-1.5 text-start">
                      <div className="flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300">
                        <Icon name="AlertTriangle" size={16} className="shrink-0" />
                        <span>{content.linux.deb.warningTitle}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {content.linux.deb.warningBody}
                      </p>
                    </div>
                  </div>

                  {/* AppImage Option */}
                  <div className="rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-purple-500/25 p-5 sm:p-6 space-y-6 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div className="space-y-2 text-start">
                        <div className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                          {content.linux.appImage.compatibility}
                        </div>
                        <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                          {content.linux.appImage.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {content.linux.appImage.description}
                        </p>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {content.linux.appImage.fileLabel}
                        </div>
                      </div>

                      <a
                        href={DESKTOP_DOWNLOAD_URLS.linuxAppImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all active:scale-[0.98] whitespace-nowrap"
                      >
                        <Icon name="Linux" size={18} />
                        <span>{content.linux.appImage.downloadBtn}</span>
                        <Icon name="Download" size={17} />
                      </a>

                      <div className="space-y-3 pt-2">
                        <h5 className="text-base font-bold text-slate-900 dark:text-white text-start">
                          {content.linux.appImage.stepsHeading}
                        </h5>
                        <StepList
                          steps={content.linux.appImage.steps}
                          accent="purple"
                          copyLabel={content.linux.copyLabel}
                          copiedLabel={content.linux.copiedLabel}
                        />
                      </div>
                    </div>

                    <div className="rounded-xl bg-purple-500/10 border border-purple-500/25 p-4 space-y-1.5 text-start">
                      <div className="flex items-center gap-2 text-sm font-bold text-purple-800 dark:text-purple-300">
                        <Icon name="Info" size={16} className="shrink-0" />
                        <span>{content.linux.appImage.warningTitle}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {content.linux.appImage.warningBody}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeOs === 'macos' && (
              <motion.div
                key="macos"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="rounded-3xl bg-white dark:bg-[#0d1020] border border-slate-200 dark:border-purple-500/20 p-6 sm:p-8 lg:p-10 space-y-8 shadow-sm"
              >
                {/* Header */}
                <div className="space-y-2 pb-6 border-b border-slate-200 dark:border-white/10 text-start">
                  <div className="text-xs font-semibold text-purple-600 dark:text-amber-300">
                    {content.macos.badge}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    {content.macos.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
                    {content.macos.subtitle}
                  </p>
                </div>

                {/* Beginner-Friendly Mac Chip Identification Guide */}
                <div className="rounded-2xl bg-slate-100/80 dark:bg-[#090c18] border border-slate-200 dark:border-amber-500/25 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-3 text-start">
                    <div className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      <Icon name="Cpu" size={20} className="text-amber-500 shrink-0" />
                      <span>{content.macos.chipFinder.title}</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {content.macos.chipFinder.subtitle}
                    </p>
                    <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-decimal ps-5">
                      {content.macos.chipFinder.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      <div className="px-3.5 py-2.5 rounded-xl bg-purple-600/15 border border-purple-500/30 text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
                        {content.macos.chipFinder.appleSiliconRule}
                      </div>
                      <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200">
                        {content.macos.chipFinder.intelRule}
                      </div>
                    </div>
                  </div>

                  {/* Visual About This Mac Window Mockup */}
                  <div dir="ltr" className="lg:col-span-5">
                    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 shadow-md space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {content.macos.chipFinder.aboutWindowTitle}
                        </span>
                        <span className="w-8" />
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/25">
                          <span className="font-semibold text-slate-600 dark:text-slate-300">
                            {content.macos.chipFinder.aboutChipLabel}
                          </span>
                          <span className="font-bold text-purple-700 dark:text-purple-300">
                            {content.macos.chipFinder.aboutChipExample}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25">
                          <span className="font-semibold text-slate-600 dark:text-slate-300">
                            {content.macos.chipFinder.aboutIntelLabel}
                          </span>
                          <span className="font-bold text-amber-700 dark:text-amber-300 truncate">
                            {content.macos.chipFinder.aboutIntelExample}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Two Separate macOS Downloads */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Apple Silicon */}
                  <div className="rounded-2xl bg-slate-50 dark:bg-[#090c18] border border-slate-200 dark:border-purple-500/30 p-5 sm:p-6 flex flex-col justify-between gap-5 text-start">
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-purple-600 dark:text-purple-300">
                        {content.macos.appleSilicon.compatibility}
                      </div>
                      <h4 className="text-xl font-black text-slate-900 dark:text-white">
                        {content.macos.appleSilicon.title}
                      </h4>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 break-all">
                        {content.macos.appleSilicon.fileLabel}
                      </p>
                    </div>
                    <a
                      href={DESKTOP_DOWNLOAD_URLS.macAppleSilicon}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-bold text-sm shadow-lg shadow-purple-600/20 transition-all active:scale-[0.98] whitespace-nowrap"
                    >
                      <Icon name="Apple" size={18} />
                      <span>{content.macos.appleSilicon.downloadBtn}</span>
                      <Icon name="Download" size={17} />
                    </a>
                  </div>

                  {/* Intel */}
                  <div className="rounded-2xl bg-slate-50 dark:bg-[#090c18] border border-slate-200 dark:border-amber-500/30 p-5 sm:p-6 flex flex-col justify-between gap-5 text-start">
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-amber-600 dark:text-amber-300">
                        {content.macos.intel.compatibility}
                      </div>
                      <h4 className="text-xl font-black text-slate-900 dark:text-white">
                        {content.macos.intel.title}
                      </h4>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 break-all">
                        {content.macos.intel.fileLabel}
                      </p>
                    </div>
                    <a
                      href={DESKTOP_DOWNLOAD_URLS.macIntel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-300 dark:border-amber-400/40 text-white font-bold text-sm transition-all active:scale-[0.98] whitespace-nowrap"
                    >
                      <Icon name="Apple" size={18} />
                      <span>{content.macos.intel.downloadBtn}</span>
                      <Icon name="Download" size={17} />
                    </a>
                  </div>
                </div>

                {/* DMG Visual + Step-by-Step Guide */}
                <div className="space-y-6">
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white text-start">
                    {content.macos.stepsHeading}
                  </h4>

                  <MacDmgVisualDiagram
                    title={content.macos.visualTitle}
                    caption={content.macos.visualCaption}
                  />

                  <StepList steps={content.macos.steps} accent="purple" />
                </div>

                {/* macOS Gatekeeper Warning */}
                <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-5 sm:p-6 space-y-3 text-start">
                  <div className="flex items-center gap-2.5 text-base font-bold text-amber-800 dark:text-amber-300">
                    <Icon name="ShieldAlert" size={20} className="shrink-0" />
                    <span>{content.macos.warningTitle}</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {content.macos.warningBody}
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc ps-5">
                    {content.macos.warningSteps.map((ws, i) => (
                      <li key={i}>{ws}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* OFFICIAL VERIFICATION & SAFETY SECTION */}
      <section className="py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white dark:bg-[#0d1020] border border-slate-200 dark:border-purple-500/20 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 text-start max-w-2xl">
              <div className="flex items-center gap-2.5 text-lg font-bold text-slate-900 dark:text-white">
                <Icon name="ShieldCheck" size={22} className="text-amber-500 shrink-0" />
                <span>{content.safety.title}</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {content.safety.description}
              </p>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 text-start">
              {content.safety.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Icon name="CheckCircle" size={17} className="text-purple-500 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* EXPANDABLE INSTALLATION FAQ */}
      <section id="installation-faq" className="scroll-mt-24 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 text-start">
            <h2
              className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {content.faq.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {content.faq.subheading}
            </p>
          </div>

          <div className="space-y-3">
            {content.faq.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white dark:bg-[#0d1020] border border-slate-200 dark:border-white/10 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <Icon
                      name="ChevronDown"
                      size={18}
                      className={`text-purple-500 dark:text-amber-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        className="px-5 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/5 text-start"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION CTA */}
      <section className="py-6 sm:py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-purple-900/15 via-white to-amber-500/10 dark:from-purple-950/60 dark:via-[#0d1020] dark:to-amber-950/30 border border-purple-500/25 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-start">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {content.bottomCta.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {content.bottomCta.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('os-selection')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-bold text-sm shadow-lg shadow-purple-600/20 transition-all whitespace-nowrap cursor-pointer"
              >
                <Icon name="CircleArrowUp" size={17} />
                <span>{content.bottomCta.button}</span>
              </button>
              <a
                href="https://discord.gg/pygmDWFAHK"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-white/10 hover:bg-slate-100 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Icon name="Discord" size={17} className="text-[#5865F2]" />
                <span>{content.bottomCta.discord}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DesktopPage;
