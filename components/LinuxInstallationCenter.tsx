import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../src/contexts/LanguageContext';
import Icon from './Icon';
import { DESKTOP_DOWNLOAD_URLS } from '../src/data/desktopContent';
import { LINUX_GUIDE_CONTENT } from '../src/data/linuxGuide';
import type {
  LinuxArchKey,
  LinuxDistroKey,
  LinuxInstallStepItem,
} from '../src/data/linuxGuideTypes';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface TerminalBlockProps {
  command: string;
  label?: string;
  terminalLabel: string;
  copyLabel: string;
  copiedLabel: string;
  accent?: 'amber' | 'purple' | 'emerald';
}

const TerminalBlock: React.FC<TerminalBlockProps> = ({
  command,
  label,
  terminalLabel,
  copyLabel,
  copiedLabel,
  accent = 'amber',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard
        .writeText(command)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        })
        .catch(() => {});
    }
  };

  const borderAccent =
    accent === 'purple'
      ? 'border-purple-500/30'
      : accent === 'emerald'
      ? 'border-emerald-500/30'
      : 'border-amber-500/30';

  const cmdColor =
    accent === 'purple'
      ? 'text-purple-200'
      : accent === 'emerald'
      ? 'text-emerald-300'
      : 'text-amber-300';

  return (
    <div
      dir="ltr"
      className={`rounded-xl bg-slate-950 border ${borderAccent} overflow-hidden shadow-md text-left`}
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-900/90 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-mono text-slate-400 truncate">
            {label ? `${terminalLabel} · ${label}` : terminalLabel}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`${copyLabel}: ${command}`}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-sans font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            copied
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'bg-white/10 hover:bg-purple-600/40 text-slate-200 border border-white/10'
          }`}
        >
          <Icon name={copied ? 'Check' : 'Copy'} size={13} />
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <div className="px-4 py-3 overflow-x-auto">
        <pre className="font-mono text-xs sm:text-sm leading-relaxed select-text whitespace-pre">
          <span className="text-slate-500 select-none mr-2">$</span>
          <code className={`${cmdColor} select-all`}>{command}</code>
        </pre>
      </div>
    </div>
  );
};

const StageHeader: React.FC<{
  number: number;
  title: string;
  intro: string;
  iconName: string;
  isDone: boolean;
  onToggleDone: () => void;
  stageWord: string;
  markDoneLabel: string;
  markedDoneLabel: string;
}> = ({
  number,
  title,
  intro,
  iconName,
  isDone,
  onToggleDone,
  stageWord,
  markDoneLabel,
  markedDoneLabel,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-white/10">
    <div className="flex items-start gap-3.5 text-start min-w-0">
      <div
        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 font-black text-base tabular-nums border transition-colors ${
          isDone
            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/35'
            : 'bg-gradient-to-br from-purple-600/20 to-amber-500/20 text-purple-700 dark:text-amber-300 border-purple-500/30'
        }`}
      >
        {isDone ? <Icon name="Check" size={20} /> : number}
      </div>
      <div className="space-y-1 min-w-0">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-amber-300">
          <Icon name={iconName} size={14} className="shrink-0" />
          <span>
            {stageWord} {number}
          </span>
        </div>
        <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
          {title}
        </h4>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {intro}
        </p>
      </div>
    </div>

    <button
      type="button"
      onClick={onToggleDone}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer ${
        isDone
          ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
          : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-purple-500/40'
      }`}
    >
      <Icon name={isDone ? 'CheckCircle' : 'Check'} size={14} />
      <span>{isDone ? markedDoneLabel : markDoneLabel}</span>
    </button>
  </div>
);

const InstallMethodSteps: React.FC<{
  steps: LinuxInstallStepItem[];
  accent: 'amber' | 'purple';
  terminalLabel: string;
  copyLabel: string;
  copiedLabel: string;
  exampleOutputLabel: string;
}> = ({
  steps,
  accent,
  terminalLabel,
  copyLabel,
  copiedLabel,
  exampleOutputLabel,
}) => {
  const numStyle =
    accent === 'amber'
      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
      : 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30';

  return (
    <ol className="space-y-4">
      {steps.map((step, idx) => (
        <li
          key={idx}
          className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-[#0b0f1e] border border-slate-200 dark:border-white/10"
        >
          <span
            className={`w-8 h-8 rounded-xl border flex items-center justify-center text-sm font-black tabular-nums shrink-0 mt-0.5 ${numStyle}`}
          >
            {idx + 1}
          </span>
          <div className="min-w-0 flex-1 space-y-3 text-start">
            <div className="space-y-1">
              <h5 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {step.title}
              </h5>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </div>

            {step.command && (
              <TerminalBlock
                command={step.command}
                terminalLabel={terminalLabel}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
                accent={accent}
              />
            )}

            {step.promptExample && (
              <div className="rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 p-3.5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {exampleOutputLabel}
                </div>
                <pre
                  dir="ltr"
                  className="text-xs font-mono text-slate-800 dark:text-amber-200 bg-white dark:bg-slate-950 rounded-lg px-3 py-2 border border-slate-200 dark:border-white/10 overflow-x-auto text-left select-text"
                >
                  {step.promptExample}
                </pre>
                {step.promptGuidance && (
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.promptGuidance}
                  </p>
                )}
              </div>
            )}

            {step.tip && (
              <p className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2 pt-0.5">
                <Icon name="Info" size={15} className="text-amber-500 shrink-0 mt-0.5" />
                <span>{step.tip}</span>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};

const LinuxInstallationCenter: React.FC = () => {
  const { language, dir } = useLanguage();
  const g = LINUX_GUIDE_CONTENT[language] || LINUX_GUIDE_CONTENT.en;
  const prefersReducedMotion = useReducedMotion();

  const [selectedArch, setSelectedArch] = useState<LinuxArchKey>('x86_64');
  const [selectedDistro, setSelectedDistro] = useState<LinuxDistroKey>('ubuntu');
  const [installMethodTab, setInstallMethodTab] = useState<'deb' | 'appimage'>('deb');
  const [completedStages, setCompletedStages] = useState<Record<number, boolean>>({});
  const [activeStage, setActiveStage] = useState<number>(1);
  const [scrollProgressPct, setScrollProgressPct] = useState<number>(14);
  const [isProgressStuck, setIsProgressStuck] = useState<boolean>(false);
  const [openTroubleshootingId, setOpenTroubleshootingId] = useState<string | null>(
    g.stage7.items[0]?.id ?? null
  );

  const progressSentinelRef = useRef<HTMLDivElement | null>(null);
  const stageRowRef = useRef<HTMLDivElement | null>(null);
  const stageBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isManualJumpRef = useRef<boolean>(false);

  const toggleStageDone = (stageNum: number) => {
    setCompletedStages((prev) => ({ ...prev, [stageNum]: !prev[stageNum] }));
  };

  const completedCount = Object.values(completedStages).filter(Boolean).length;

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgressFromScroll = () => {
      rafId = null;

      if (progressSentinelRef.current) {
        const sentinelTop = progressSentinelRef.current.getBoundingClientRect().top;
        setIsProgressStuck(sentinelTop <= 74);
      }

      if (isManualJumpRef.current) return;

      const stageElements = g.progress.stages
        .map((st, index) => ({
          num: index + 1,
          el: document.getElementById(st.id),
        }))
        .filter((item): item is { num: number; el: HTMLElement } => item.el !== null);

      if (stageElements.length === 0) return;

      const triggerLine = window.innerWidth >= 640 ? 235 : 220;
      let currentStage = 1;

      for (const item of stageElements) {
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          currentStage = item.num;
        }
      }

      setActiveStage(currentStage);

      // Compute smooth continuous scroll progress across Stage 1 -> Stage 7
      const firstRect = stageElements[0].el.getBoundingClientRect();
      const lastRect = stageElements[stageElements.length - 1].el.getBoundingClientRect();
      const firstTopDoc = firstRect.top + window.scrollY;
      const lastBottomDoc = lastRect.bottom + window.scrollY - window.innerHeight * 0.45;
      const currentDoc = window.scrollY + triggerLine;
      const span = Math.max(1, lastBottomDoc - firstTopDoc);
      const rawPct = Math.round(((currentDoc - firstTopDoc) / span) * 100);
      const clampedPct = Math.max(
        Math.round((1 / g.progress.stages.length) * 100),
        Math.min(100, rawPct)
      );
      setScrollProgressPct(clampedPct);
    };

    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgressFromScroll);
    };

    updateProgressFromScroll();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [g.progress.stages]);

  useEffect(() => {
    const container = stageRowRef.current;
    const activeBtn = stageBtnRefs.current[activeStage - 1];
    if (!container || !activeBtn) return;

    // Only horizontally scroll the stage strip when it overflows (mobile/tablet)
    if (container.scrollWidth > container.clientWidth + 4) {
      const targetLeft =
        activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
      container.scrollTo({
        left: targetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [activeStage, prefersReducedMotion]);

  const jumpToStage = (stageNum: number) => {
    setActiveStage(stageNum);
    setScrollProgressPct(Math.round((stageNum / g.progress.stages.length) * 100));
    const stageMeta = g.progress.stages[stageNum - 1];
    if (!stageMeta) return;
    const el = document.getElementById(stageMeta.id);
    if (el) {
      isManualJumpRef.current = true;
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      window.setTimeout(() => {
        isManualJumpRef.current = false;
      }, prefersReducedMotion ? 50 : 650);
    }
  };

  const handleSelectDistro = (distroKey: LinuxDistroKey) => {
    setSelectedDistro(distroKey);
    if (distroKey === 'ubuntu') {
      setInstallMethodTab('deb');
    } else {
      setInstallMethodTab('appimage');
    }
  };

  const selectedArchInfo =
    g.stage2.rows.find((r) => r.arch === selectedArch) || g.stage2.rows[0];
  const activeDistroGuide = g.stage3.distros[selectedDistro];

  const transitionProps = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: EASE_OUT_EXPO };

  return (
    <div dir={dir} className="space-y-8 text-start">
      {/* LINUX INSTALLATION CENTER HEADER */}
      <div className="pb-6 border-b border-slate-200 dark:border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-amber-300">
            <Icon name="Linux" size={16} className="shrink-0" />
            <span>{g.header.badge}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-lg">
            <Icon name="ShieldCheck" size={14} className="shrink-0" />
            <span>{g.ui.supportedBadge}:</span>
            <code dir="ltr" className="font-mono font-bold">
              x86_64 / amd64
            </code>
          </span>
        </div>

        <div className="space-y-2">
          <h3
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {g.header.title}
          </h3>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {g.header.subtitle}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {g.header.detectedArchHint}
          </p>
        </div>
      </div>

      {/* STICKY SENTINEL */}
      <div ref={progressSentinelRef} aria-hidden="true" className="h-px w-full -mb-7 pointer-events-none" />

      {/* STICKY ANIMATED WIZARD PROGRESS STEPPER */}
      <motion.nav
        aria-label={g.progress.label}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: isProgressStuck ? 0 : 0,
              }
        }
        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
        className={`sticky top-[68px] sm:top-[72px] z-30 rounded-2xl border transition-all duration-300 ${
          isProgressStuck
            ? 'bg-white/90 dark:bg-[#090c18]/90 backdrop-blur-xl border-purple-500/35 dark:border-amber-400/35 shadow-xl shadow-purple-950/10 dark:shadow-black/50 p-3 sm:p-4 space-y-2.5'
            : 'bg-slate-100/90 dark:bg-[#090c18] border-slate-200 dark:border-white/10 p-4 sm:p-5 space-y-3.5'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider shrink-0">
              {g.progress.label}
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeStage}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                className="font-bold text-purple-600 dark:text-amber-300 truncate"
              >
                {g.progress.stageWord} {activeStage}/7: {g.progress.stages[activeStage - 1]?.shortTitle}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-semibold text-purple-700 dark:text-amber-300 tabular-nums">
              {completedCount} / {g.progress.stages.length} {g.progress.completedCountLabel}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-purple-600/15 dark:bg-amber-400/15 text-purple-700 dark:text-amber-300 font-mono font-bold tabular-nums">
              {scrollProgressPct}%
            </span>
          </div>
        </div>

        {/* Animated Progress Bar Track */}
        <div className="relative w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <motion.div
            className="relative h-full rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-amber-500 overflow-hidden"
            initial={false}
            animate={{
              width: `${Math.max(scrollProgressPct, Math.round((completedCount / g.progress.stages.length) * 100))}%`,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 180, damping: 26, mass: 0.7 }
            }
          >
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                animate={{ x: ['-120%', '380%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </motion.div>
        </div>

        {/* 7 Stage Pills/Cards */}
        <div
          ref={stageRowRef}
          className="flex lg:grid lg:grid-cols-7 gap-2 overflow-x-auto lg:overflow-visible no-scrollbar pb-0.5"
        >
          {g.progress.stages.map((st, index) => {
            const num = index + 1;
            const isDone = Boolean(completedStages[num]);
            const isActive = activeStage === num;

            return (
              <button
                key={st.id}
                ref={(el) => {
                  stageBtnRefs.current[index] = el;
                }}
                type="button"
                onClick={() => jumpToStage(num)}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-xl border text-start transition-colors cursor-pointer shrink-0 lg:shrink min-w-[140px] lg:min-w-0 ${
                  isActive
                    ? 'border-purple-500/60 dark:border-amber-400/60 text-slate-900 dark:text-white shadow-sm'
                    : isDone
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                    : 'bg-white/60 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-purple-400/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'linux-active-stage-bg'}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white dark:bg-purple-950/75 -z-0"
                  />
                )}
                <span
                  className={`relative z-10 w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black tabular-nums shrink-0 transition-transform duration-200 ${
                    isDone
                      ? 'bg-emerald-500 text-white'
                      : isActive
                      ? 'bg-gradient-to-br from-purple-600 to-amber-500 text-white scale-105'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {isDone ? <Icon name="Check" size={13} /> : num}
                </span>
                <span className="relative z-10 text-xs font-semibold leading-tight line-clamp-2">
                  {st.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>

      {/* ===================================================================== */}
      {/* STAGE 1: IDENTIFY YOUR LINUX SYSTEM                                   */}
      {/* ===================================================================== */}
      <section
        id={g.progress.stages[0].id}
        onFocus={() => setActiveStage(1)}
        className="scroll-mt-52 sm:scroll-mt-48 rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-white/10 p-5 sm:p-7 space-y-6"
      >
        <StageHeader
          number={1}
          title={g.stage1.title}
          intro={g.stage1.intro}
          iconName="Terminal"
          isDone={Boolean(completedStages[1])}
          onToggleDone={() => toggleStageDone(1)}
          stageWord={g.progress.stageWord}
          markDoneLabel={g.progress.markDone}
          markedDoneLabel={g.progress.markedDone}
        />

        {/* How to open Terminal Card */}
        <div className="rounded-2xl bg-white dark:bg-[#0e1222] border border-purple-500/25 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-base font-bold text-slate-900 dark:text-white">
              <Icon name="Terminal" size={19} className="text-purple-500 shrink-0" />
              <span>{g.stage1.shortcutCard.title}</span>
            </div>
            <div dir="ltr" className="inline-flex items-center gap-1.5">
              {g.stage1.shortcutCard.keys.map((keyLabel, idx) => (
                <React.Fragment key={keyLabel}>
                  <kbd className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-white/15 font-mono text-xs font-bold text-slate-900 dark:text-amber-300 shadow-xs">
                    {keyLabel}
                  </kbd>
                  {idx < g.stage1.shortcutCard.keys.length - 1 && (
                    <span className="text-xs font-bold text-slate-400">+</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {g.stage1.shortcutCard.description}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
            <Icon name="Info" size={15} className="text-amber-500 shrink-0 mt-0.5" />
            <span>{g.stage1.shortcutCard.fallbackTip}</span>
          </p>
        </div>

        {/* Command 1: cat /etc/os-release */}
        <div className="space-y-3">
          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
            {g.stage1.osReleaseCmd.label}
          </h5>
          <TerminalBlock
            command={g.stage1.osReleaseCmd.command}
            terminalLabel={g.ui.terminalLabel}
            copyLabel={g.ui.copy}
            copiedLabel={g.ui.copied}
          />
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {g.stage1.osReleaseCmd.explanation}
          </p>

          {/* Distribution Examples */}
          <div className="pt-2 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {g.stage1.osReleaseExamplesTitle}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {g.stage1.osReleaseExamples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white dark:bg-[#0e1222] border border-slate-200 dark:border-white/10 p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {ex.distro}
                    </span>
                    <span className="text-[11px] font-semibold text-purple-600 dark:text-amber-300">
                      {ex.family}
                    </span>
                  </div>
                  <div
                    dir="ltr"
                    className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate text-left"
                  >
                    {ex.sampleLine}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Command 2: uname -r */}
        <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-white/10">
          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
            {g.stage1.kernelCmd.label}
          </h5>
          <TerminalBlock
            command={g.stage1.kernelCmd.command}
            terminalLabel={g.ui.terminalLabel}
            copyLabel={g.ui.copy}
            copiedLabel={g.ui.copied}
            accent="purple"
          />
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {g.stage1.kernelCmd.explanation}
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STAGE 2: CHECK YOUR CPU ARCHITECTURE                                  */}
      {/* ===================================================================== */}
      <section
        id={g.progress.stages[1].id}
        onFocus={() => setActiveStage(2)}
        className="scroll-mt-52 sm:scroll-mt-48 rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-white/10 p-5 sm:p-7 space-y-6"
      >
        <StageHeader
          number={2}
          title={g.stage2.title}
          intro={g.stage2.intro}
          iconName="Cpu"
          isDone={Boolean(completedStages[2])}
          onToggleDone={() => toggleStageDone(2)}
          stageWord={g.progress.stageWord}
          markDoneLabel={g.progress.markDone}
          markedDoneLabel={g.progress.markedDone}
        />

        <div className="space-y-3">
          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
            {g.stage2.unameCmd.label}
          </h5>
          <TerminalBlock
            command={g.stage2.unameCmd.command}
            terminalLabel={g.ui.terminalLabel}
            copyLabel={g.ui.copy}
            copiedLabel={g.ui.copied}
          />
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {g.stage2.unameCmd.explanation}
          </p>
        </div>

        {/* OS architecture vs Hardware note */}
        <div className="rounded-xl bg-purple-500/10 border border-purple-500/25 p-4 flex items-start gap-3">
          <Icon name="Info" size={19} className="text-purple-600 dark:text-purple-300 shrink-0 mt-0.5" />
          <div className="space-y-1 text-start">
            <div className="text-sm font-bold text-purple-900 dark:text-purple-200">
              {g.stage2.osArchImportantNoteTitle}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {g.stage2.osArchImportantNoteBody}
            </p>
          </div>
        </div>

        {/* Interactive Architecture Checker + Table */}
        <div className="space-y-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            {g.stage2.interactivePickerLabel}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1222]">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-white/10 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-4 text-start">{g.stage2.tableHeaders.output}</th>
                  <th className="py-3 px-4 text-start">{g.stage2.tableHeaders.architecture}</th>
                  <th className="py-3 px-4 text-start">{g.stage2.tableHeaders.choice}</th>
                  <th className="py-3 px-4 text-start">{g.stage2.tableHeaders.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {g.stage2.rows.map((row) => {
                  const isSelected = selectedArch === row.arch;
                  return (
                    <tr
                      key={row.arch}
                      onClick={() => setSelectedArch(row.arch)}
                      className={`transition-colors cursor-pointer ${
                        isSelected
                          ? row.supported
                            ? 'bg-emerald-500/10'
                            : 'bg-amber-500/10'
                          : 'hover:bg-slate-50 dark:hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedArch(row.arch);
                          }}
                          className="inline-flex items-center gap-2 cursor-pointer"
                        >
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'border-purple-500 bg-purple-600'
                                : 'border-slate-400 dark:border-slate-600'
                            }`}
                          >
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                          <code
                            dir="ltr"
                            className="font-mono font-bold text-xs sm:text-sm px-2 py-0.5 rounded bg-slate-950 text-amber-300"
                          >
                            {row.output}
                          </code>
                        </button>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                        <span dir="ltr" className="inline-block">
                          {row.architectureName}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        {row.downloadChoice}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${
                            row.supported
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          <Icon
                            name={row.supported ? 'CheckCircle' : 'AlertTriangle'}
                            size={13}
                          />
                          <span>{row.statusLabel}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Dynamic Feedback Banner for Selected Architecture */}
          <div
            className={`rounded-xl border p-4 flex items-start gap-3 ${
              selectedArchInfo.supported
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-100'
                : 'bg-amber-500/10 border-amber-500/35 text-amber-950 dark:text-amber-100'
            }`}
          >
            <Icon
              name={selectedArchInfo.supported ? 'CheckCircle' : 'ShieldAlert'}
              size={20}
              className={`shrink-0 mt-0.5 ${
                selectedArchInfo.supported
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            />
            <div className="space-y-1 text-start">
              <div className="text-sm font-bold flex flex-wrap items-center gap-2">
                <code dir="ltr" className="font-mono px-1.5 py-0.5 rounded bg-slate-950 text-amber-300 text-xs">
                  {selectedArchInfo.output}
                </code>
                <span>— {selectedArchInfo.statusLabel}</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                {selectedArchInfo.explanation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STAGE 3: PREPARE YOUR LINUX SYSTEM & TERMINAL NOTICES                 */}
      {/* ===================================================================== */}
      <section
        id={g.progress.stages[2].id}
        onFocus={() => setActiveStage(3)}
        className="scroll-mt-52 sm:scroll-mt-48 rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-white/10 p-5 sm:p-7 space-y-6"
      >
        <StageHeader
          number={3}
          title={g.stage3.title}
          intro={g.stage3.intro}
          iconName="Settings"
          isDone={Boolean(completedStages[3])}
          onToggleDone={() => toggleStageDone(3)}
          stageWord={g.progress.stageWord}
          markDoneLabel={g.progress.markDone}
          markedDoneLabel={g.progress.markedDone}
        />

        {/* Warning Banner: Do not mix package managers */}
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-start gap-3">
          <Icon name="AlertTriangle" size={20} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-start">
            <div className="text-sm font-bold text-amber-900 dark:text-amber-200">
              {g.stage3.safetyBannerTitle}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {g.stage3.safetyBannerBody}
            </p>
          </div>
        </div>

        {/* Distribution Tabs */}
        <div className="space-y-4">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            {g.stage3.distroPickerLabel}
          </div>

          <div
            role="tablist"
            aria-label={g.stage3.distroPickerLabel}
            className="flex flex-wrap gap-2"
          >
            {(['ubuntu', 'fedora', 'arch', 'opensuse', 'other'] as LinuxDistroKey[]).map(
              (dKey) => {
                const d = g.stage3.distros[dKey];
                const isSelected = selectedDistro === dKey;
                return (
                  <button
                    key={dKey}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectDistro(dKey)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/20'
                        : 'bg-white dark:bg-[#0e1222] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-purple-500/40'
                    }`}
                  >
                    {d.name}
                  </button>
                );
              }
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDistro}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transitionProps}
              className="rounded-2xl bg-white dark:bg-[#0e1222] border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
                <div className="space-y-1">
                  <h5 className="text-lg font-black text-slate-900 dark:text-white">
                    {activeDistroGuide.name}
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activeDistroGuide.examples}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 pt-1">
                    {activeDistroGuide.summary}
                  </p>
                </div>
                <span
                  dir="ltr"
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs font-mono font-bold text-purple-700 dark:text-amber-300"
                >
                  {activeDistroGuide.packageManager}
                </span>
              </div>

              {activeDistroGuide.updateCommand && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {activeDistroGuide.updateCommand.label}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                      {g.ui.requiredLabel}
                    </span>
                  </div>
                  <TerminalBlock
                    command={activeDistroGuide.updateCommand.command}
                    terminalLabel={g.ui.terminalLabel}
                    copyLabel={g.ui.copy}
                    copiedLabel={g.ui.copied}
                  />
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeDistroGuide.updateCommand.explanation}
                  </p>
                </div>
              )}

              {activeDistroGuide.basicToolsCommand && (
                <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {activeDistroGuide.basicToolsCommand.label}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {activeDistroGuide.basicToolsCommand.optionalBadge || g.ui.optionalLabel}
                    </span>
                  </div>
                  <TerminalBlock
                    command={activeDistroGuide.basicToolsCommand.command}
                    terminalLabel={g.ui.terminalLabel}
                    copyLabel={g.ui.copy}
                    copiedLabel={g.ui.copied}
                    accent="purple"
                  />
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeDistroGuide.basicToolsCommand.explanation}
                  </p>
                </div>
              )}

              {activeDistroGuide.optionalToolsCommand && (
                <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {activeDistroGuide.optionalToolsCommand.label}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25">
                      {activeDistroGuide.optionalToolsCommand.optionalBadge || g.ui.optionalBadge}
                    </span>
                  </div>
                  <TerminalBlock
                    command={activeDistroGuide.optionalToolsCommand.command}
                    terminalLabel={g.ui.terminalLabel}
                    copyLabel={g.ui.copy}
                    copiedLabel={g.ui.copied}
                    accent="purple"
                  />
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeDistroGuide.optionalToolsCommand.explanation}
                  </p>
                </div>
              )}

              {activeDistroGuide.notes.length > 0 && (
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc ps-5 pt-2">
                  {activeDistroGuide.notes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              )}

              {activeDistroGuide.warningNote && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                  <Icon name="AlertTriangle" size={16} className="shrink-0 mt-0.5" />
                  <span>{activeDistroGuide.warningNote}</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Beginner-Friendly Terminal Notices */}
        <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-4">
          <div className="space-y-1">
            <h5 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Icon name="HelpCircle" size={19} className="text-amber-500 shrink-0" />
              <span>{g.stage3.terminalNoticesTitle}</span>
            </h5>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {g.stage3.terminalNoticesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g.stage3.terminalNotices.map((notice) => (
              <div
                key={notice.id}
                className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
                  notice.isSshWarning
                    ? 'bg-amber-500/10 border-amber-500/35'
                    : 'bg-white dark:bg-[#0e1222] border-slate-200 dark:border-white/10'
                }`}
              >
                <div
                  dir="ltr"
                  className="rounded-lg bg-slate-950 border border-white/10 px-3 py-2 font-mono text-xs text-amber-300 overflow-x-auto text-left select-text"
                >
                  {notice.promptSnippet}
                </div>
                <h6 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  {notice.isSshWarning && (
                    <Icon name="ShieldAlert" size={16} className="text-amber-500 shrink-0" />
                  )}
                  <span>{notice.title}</span>
                </h6>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc ps-5 leading-relaxed">
                  {notice.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STAGE 4: CHOOSE THE CORRECT SECRETAREA DOWNLOAD                       */}
      {/* ===================================================================== */}
      <section
        id={g.progress.stages[3].id}
        onFocus={() => setActiveStage(4)}
        className="scroll-mt-52 sm:scroll-mt-48 rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-white/10 p-5 sm:p-7 space-y-6"
      >
        <StageHeader
          number={4}
          title={g.stage4.title}
          intro={g.stage4.intro}
          iconName="Download"
          isDone={Boolean(completedStages[4])}
          onToggleDone={() => toggleStageDone(4)}
          stageWord={g.progress.stageWord}
          markDoneLabel={g.progress.markDone}
          markedDoneLabel={g.progress.markedDone}
        />

        {/* Beginner recommendation callout */}
        <div className="rounded-xl bg-purple-500/10 border border-purple-500/25 p-4 flex items-start gap-3">
          <Icon name="Bulb" size={19} className="text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {g.stage4.beginnerRecommendationTitle}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {g.stage4.beginnerRecommendationBody}
            </p>
          </div>
        </div>

        {/* Conditional: Only display downloads when selectedArch === 'x86_64' */}
        {!selectedArchInfo.supported ? (
          <div className="rounded-2xl bg-rose-500/10 border border-rose-500/35 p-5 sm:p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Icon name="ShieldAlert" size={22} className="text-rose-500 shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h5 className="text-base sm:text-lg font-black text-rose-900 dark:text-rose-200">
                    {g.stage4.unsupportedTitle}
                  </h5>
                  <code
                    dir="ltr"
                    className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-950 text-amber-300"
                  >
                    {selectedArchInfo.output}
                  </code>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {g.stage4.unsupportedBody}
                </p>
              </div>
            </div>

            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc ps-5">
              {g.stage4.unsupportedDetails.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setSelectedArch('x86_64')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:border-purple-500/50 transition-colors cursor-pointer"
            >
              <Icon name="RefreshCw" size={15} />
              <span>{g.stage4.switchToX64Btn}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Official .deb Card */}
            <div className="rounded-2xl bg-white dark:bg-[#0e1222] border border-amber-500/35 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-sm">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    {g.stage4.debCard.badge}
                  </span>
                  <span
                    dir="ltr"
                    className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"
                  >
                    {g.stage4.debCard.archBadge}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h5 className="text-xl font-black text-slate-900 dark:text-white">
                      {g.stage4.debCard.title}
                    </h5>
                    {selectedDistro === 'ubuntu' && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                        {g.stage4.debCard.recommendedTag}
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {g.stage4.debCard.compatibility}
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {g.stage4.debCard.description}
                </p>

                <div
                  dir="ltr"
                  className="text-xs font-mono text-slate-700 dark:text-amber-200 bg-slate-100 dark:bg-slate-950 px-3 py-2 rounded-lg border border-slate-200 dark:border-white/10 truncate text-left"
                >
                  {g.stage4.debCard.fileName}
                </div>
              </div>

              <a
                href={DESKTOP_DOWNLOAD_URLS.linuxDeb}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <Icon name="Linux" size={18} />
                <span>{g.stage4.debCard.downloadBtn}</span>
                <Icon name="Download" size={17} />
              </a>
            </div>

            {/* Official .AppImage Card */}
            <div className="rounded-2xl bg-white dark:bg-[#0e1222] border border-purple-500/35 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-sm">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                    {g.stage4.appImageCard.badge}
                  </span>
                  <span
                    dir="ltr"
                    className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-800 dark:text-purple-200 border border-purple-500/30"
                  >
                    {g.stage4.appImageCard.archBadge}
                  </span>
                </div>

                <div className="space-y-1">
                  <h5 className="text-xl font-black text-slate-900 dark:text-white">
                    {g.stage4.appImageCard.title}
                  </h5>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {g.stage4.appImageCard.compatibility}
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {g.stage4.appImageCard.description}
                </p>

                <div
                  dir="ltr"
                  className="text-xs font-mono text-slate-700 dark:text-purple-200 bg-slate-100 dark:bg-slate-950 px-3 py-2 rounded-lg border border-slate-200 dark:border-white/10 truncate text-left"
                >
                  {g.stage4.appImageCard.fileName}
                </div>
              </div>

              <a
                href={DESKTOP_DOWNLOAD_URLS.linuxAppImage}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <Icon name="Linux" size={18} />
                <span>{g.stage4.appImageCard.downloadBtn}</span>
                <Icon name="Download" size={17} />
              </a>
            </div>
          </div>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <Icon name="Github" size={15} className="shrink-0" />
          <span>{g.stage4.releaseSourceNote}</span>
        </p>
      </section>

      {/* ===================================================================== */}
      {/* STAGE 5: INSTALL SECRETAREA                                           */}
      {/* ===================================================================== */}
      <section
        id={g.progress.stages[4].id}
        onFocus={() => setActiveStage(5)}
        className="scroll-mt-52 sm:scroll-mt-48 rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-white/10 p-5 sm:p-7 space-y-6"
      >
        <StageHeader
          number={5}
          title={g.stage5.title}
          intro={g.stage5.intro}
          iconName="Package"
          isDone={Boolean(completedStages[5])}
          onToggleDone={() => toggleStageDone(5)}
          stageWord={g.progress.stageWord}
          markDoneLabel={g.progress.markDone}
          markedDoneLabel={g.progress.markedDone}
        />

        {/* Method Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setInstallMethodTab('deb')}
            className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-start transition-all cursor-pointer ${
              installMethodTab === 'deb'
                ? 'bg-amber-500/15 border-amber-500/50 text-slate-900 dark:text-white shadow-sm'
                : 'bg-white dark:bg-[#0e1222] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Icon name="Package" size={18} className="text-amber-500 shrink-0" />
              <span className="font-bold text-sm">{g.stage5.debMethod.tabLabel}</span>
            </div>
            <span dir="ltr" className="font-mono text-xs text-amber-600 dark:text-amber-300">
              .deb
            </span>
          </button>

          <button
            type="button"
            onClick={() => setInstallMethodTab('appimage')}
            className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-start transition-all cursor-pointer ${
              installMethodTab === 'appimage'
                ? 'bg-purple-600/15 border-purple-500/50 text-slate-900 dark:text-white shadow-sm'
                : 'bg-white dark:bg-[#0e1222] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Icon name="Terminal" size={18} className="text-purple-500 shrink-0" />
              <span className="font-bold text-sm">{g.stage5.appImageMethod.tabLabel}</span>
            </div>
            <span dir="ltr" className="font-mono text-xs text-purple-600 dark:text-purple-300">
              .AppImage
            </span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {installMethodTab === 'deb' ? (
            <motion.div
              key="deb-method"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transitionProps}
              className="space-y-5"
            >
              <div className="space-y-1">
                <h5 className="text-lg font-black text-slate-900 dark:text-white">
                  {g.stage5.debMethod.title}
                </h5>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {g.stage5.debMethod.subtitle}
                </p>
              </div>

              <InstallMethodSteps
                steps={g.stage5.debMethod.steps}
                accent="amber"
                terminalLabel={g.ui.terminalLabel}
                copyLabel={g.ui.copy}
                copiedLabel={g.ui.copied}
                exampleOutputLabel={g.ui.exampleOutputLabel}
              />

              <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-start gap-3">
                <Icon name="AlertTriangle" size={18} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-amber-900 dark:text-amber-200">
                    {g.stage5.debMethod.warningTitle}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {g.stage5.debMethod.warningBody}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="appimage-method"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transitionProps}
              className="space-y-5"
            >
              <div className="space-y-1">
                <h5 className="text-lg font-black text-slate-900 dark:text-white">
                  {g.stage5.appImageMethod.title}
                </h5>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {g.stage5.appImageMethod.subtitle}
                </p>
              </div>

              <InstallMethodSteps
                steps={g.stage5.appImageMethod.steps}
                accent="purple"
                terminalLabel={g.ui.terminalLabel}
                copyLabel={g.ui.copy}
                copiedLabel={g.ui.copied}
                exampleOutputLabel={g.ui.exampleOutputLabel}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-purple-500/10 border border-purple-500/30 p-4 flex items-start gap-3">
                  <Icon name="Info" size={18} className="text-purple-600 dark:text-purple-300 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-purple-900 dark:text-purple-200">
                      {g.stage5.appImageMethod.fuseTitle}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {g.stage5.appImageMethod.fuseBody}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0e1222] border border-slate-200 dark:border-white/10 p-4 flex items-start gap-3">
                  <Icon name="Folder" size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {g.stage5.appImageMethod.guiPermissionTip}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ===================================================================== */}
      {/* STAGE 6: LAUNCH SECRETAREA                                            */}
      {/* ===================================================================== */}
      <section
        id={g.progress.stages[5].id}
        onFocus={() => setActiveStage(6)}
        className="scroll-mt-52 sm:scroll-mt-48 rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-white/10 p-5 sm:p-7 space-y-6"
      >
        <StageHeader
          number={6}
          title={g.stage6.title}
          intro={g.stage6.intro}
          iconName="Rocket"
          isDone={Boolean(completedStages[6])}
          onToggleDone={() => toggleStageDone(6)}
          stageWord={g.progress.stageWord}
          markDoneLabel={g.progress.markDone}
          markedDoneLabel={g.progress.markedDone}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Launch after DEB */}
          <div className="rounded-2xl bg-white dark:bg-[#0e1222] border border-slate-200 dark:border-amber-500/25 p-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
                <Icon name="Package" size={18} />
              </div>
              <div>
                <h5 className="text-base font-bold text-slate-900 dark:text-white">
                  {g.stage6.debLaunch.title}
                </h5>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {g.stage6.debLaunch.description}
                </p>
              </div>
            </div>
            <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-decimal ps-5">
              {g.stage6.debLaunch.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>

          {/* Launch AppImage */}
          <div className="rounded-2xl bg-white dark:bg-[#0e1222] border border-slate-200 dark:border-purple-500/25 p-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0">
                <Icon name="Play" size={18} />
              </div>
              <div>
                <h5 className="text-base font-bold text-slate-900 dark:text-white">
                  {g.stage6.appImageLaunch.title}
                </h5>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {g.stage6.appImageLaunch.description}
                </p>
              </div>
            </div>
            <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-decimal ps-5">
              {g.stage6.appImageLaunch.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <TerminalBlock
              command={g.stage6.appImageLaunch.command}
              terminalLabel={g.ui.terminalLabel}
              copyLabel={g.ui.copy}
              copiedLabel={g.ui.copied}
              accent="purple"
            />
          </div>
        </div>

        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 flex items-start gap-3">
          <Icon name="CheckCircle" size={19} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
              {g.stage6.verifyTipTitle}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {g.stage6.verifyTipBody}
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STAGE 7: TROUBLESHOOTING & FREQUENTLY ASKED QUESTIONS                 */}
      {/* ===================================================================== */}
      <section
        id={g.progress.stages[6].id}
        onFocus={() => setActiveStage(7)}
        className="scroll-mt-52 sm:scroll-mt-48 rounded-2xl bg-slate-50/90 dark:bg-[#090c18] border border-slate-200 dark:border-white/10 p-5 sm:p-7 space-y-6"
      >
        <StageHeader
          number={7}
          title={g.stage7.title}
          intro={g.stage7.intro}
          iconName="HelpCircle"
          isDone={Boolean(completedStages[7])}
          onToggleDone={() => toggleStageDone(7)}
          stageWord={g.progress.stageWord}
          markDoneLabel={g.progress.markDone}
          markedDoneLabel={g.progress.markedDone}
        />

        <div className="space-y-3">
          {g.stage7.items.map((item) => {
            const isOpen = openTroubleshootingId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white dark:bg-[#0e1222] border border-slate-200 dark:border-white/10 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenTroubleshootingId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-purple-500/15 text-purple-700 dark:text-amber-300 border border-purple-500/25 shrink-0">
                      {item.categoryBadge}
                    </span>
                    <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      {item.title}
                    </span>
                  </div>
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
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.16 }}
                      className="px-5 pb-5 pt-4 border-t border-slate-100 dark:border-white/10 space-y-4 text-sm text-start"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 p-3.5 space-y-1">
                          <div className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">
                            1. {g.stage7.labels.meaning}
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item.meaning}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 p-3.5 space-y-1">
                          <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                            2. {g.stage7.labels.whyItHappens}
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item.whyItHappens}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                          3. {g.stage7.labels.solution}
                        </div>
                        <ul className="space-y-1.5 text-slate-700 dark:text-slate-200 list-disc ps-5 leading-relaxed">
                          {item.solutionSteps.map((sol, idx) => (
                            <li key={idx}>{sol}</li>
                          ))}
                        </ul>
                        {item.safeCommand && (
                          <TerminalBlock
                            command={item.safeCommand}
                            terminalLabel={g.ui.terminalLabel}
                            copyLabel={g.ui.copy}
                            copiedLabel={g.ui.copied}
                            accent="emerald"
                          />
                        )}
                      </div>

                      <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 flex items-start gap-2.5">
                        <Icon name="ShieldAlert" size={17} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                            4. {g.stage7.labels.whenToStop}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {item.whenToStop}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default LinuxInstallationCenter;
