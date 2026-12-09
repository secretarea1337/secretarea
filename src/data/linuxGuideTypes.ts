export type LinuxArchKey = 'x86_64' | 'aarch64' | 'armv7l';

export type LinuxDistroKey = 'ubuntu' | 'fedora' | 'arch' | 'opensuse' | 'other';

export interface TerminalCommandItem {
  id: string;
  label?: string;
  command: string;
  explanation: string;
  optionalBadge?: string;
}

export interface ArchRow {
  arch: LinuxArchKey;
  output: string;
  architectureName: string;
  downloadChoice: string;
  supported: boolean;
  statusLabel: string;
  explanation: string;
}

export interface DistroPrepGuide {
  key: LinuxDistroKey;
  name: string;
  examples: string;
  packageManager: string;
  summary: string;
  updateCommand?: TerminalCommandItem;
  basicToolsCommand?: TerminalCommandItem;
  optionalToolsCommand?: TerminalCommandItem;
  notes: string[];
  warningNote?: string;
}

export interface TerminalNoticeItem {
  id: string;
  promptSnippet: string;
  title: string;
  bullets: string[];
  caution?: string;
  isSshWarning?: boolean;
}

export interface LinuxInstallStepItem {
  title: string;
  description: string;
  command?: string;
  commandNote?: string;
  tip?: string;
  promptExample?: string;
  promptGuidance?: string;
}

export interface LinuxTroubleshootingItem {
  id: string;
  title: string;
  categoryBadge: string;
  meaning: string;
  whyItHappens: string;
  solutionSteps: string[];
  safeCommand?: string;
  whenToStop: string;
}

export interface LinuxGuideLocaleContent {
  header: {
    badge: string;
    title: string;
    subtitle: string;
    detectedArchHint: string;
  };
  progress: {
    label: string;
    stageWord: string;
    completedCountLabel: string;
    markDone: string;
    markedDone: string;
    prevStage: string;
    nextStage: string;
    stages: Array<{
      id: string;
      shortTitle: string;
    }>;
  };
  ui: {
    copy: string;
    copied: string;
    terminalLabel: string;
    exampleOutputLabel: string;
    supportedBadge: string;
    unsupportedBadge: string;
    recommendedBadge: string;
    optionalBadge: string;
    requiredLabel: string;
    optionalLabel: string;
    architectureLabel: string;
  };
  stage1: {
    title: string;
    intro: string;
    shortcutCard: {
      title: string;
      description: string;
      keys: string[];
      fallbackTip: string;
    };
    osReleaseCmd: TerminalCommandItem;
    osReleaseExamplesTitle: string;
    osReleaseExamples: Array<{
      distro: string;
      family: string;
      sampleLine: string;
    }>;
    kernelCmd: TerminalCommandItem;
  };
  stage2: {
    title: string;
    intro: string;
    unameCmd: TerminalCommandItem;
    osArchImportantNoteTitle: string;
    osArchImportantNoteBody: string;
    interactivePickerLabel: string;
    tableHeaders: {
      output: string;
      architecture: string;
      choice: string;
      status: string;
    };
    rows: ArchRow[];
  };
  stage3: {
    title: string;
    intro: string;
    safetyBannerTitle: string;
    safetyBannerBody: string;
    distroPickerLabel: string;
    distros: Record<LinuxDistroKey, DistroPrepGuide>;
    terminalNoticesTitle: string;
    terminalNoticesSubtitle: string;
    terminalNotices: TerminalNoticeItem[];
  };
  stage4: {
    title: string;
    intro: string;
    beginnerRecommendationTitle: string;
    beginnerRecommendationBody: string;
    unsupportedTitle: string;
    unsupportedBody: string;
    unsupportedDetails: string[];
    switchToX64Btn: string;
    debCard: {
      title: string;
      badge: string;
      archBadge: string;
      compatibility: string;
      description: string;
      fileName: string;
      downloadBtn: string;
      recommendedTag: string;
    };
    appImageCard: {
      title: string;
      badge: string;
      archBadge: string;
      compatibility: string;
      description: string;
      fileName: string;
      downloadBtn: string;
    };
    releaseSourceNote: string;
  };
  stage5: {
    title: string;
    intro: string;
    debMethod: {
      tabLabel: string;
      title: string;
      subtitle: string;
      steps: LinuxInstallStepItem[];
      warningTitle: string;
      warningBody: string;
    };
    appImageMethod: {
      tabLabel: string;
      title: string;
      subtitle: string;
      steps: LinuxInstallStepItem[];
      fuseTitle: string;
      fuseBody: string;
      guiPermissionTip: string;
    };
  };
  stage6: {
    title: string;
    intro: string;
    debLaunch: {
      title: string;
      description: string;
      steps: string[];
    };
    appImageLaunch: {
      title: string;
      description: string;
      steps: string[];
      command: string;
    };
    verifyTipTitle: string;
    verifyTipBody: string;
  };
  stage7: {
    title: string;
    intro: string;
    labels: {
      meaning: string;
      whyItHappens: string;
      solution: string;
      whenToStop: string;
    };
    items: LinuxTroubleshootingItem[];
  };
}
