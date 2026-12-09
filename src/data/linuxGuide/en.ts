import type { LinuxGuideLocaleContent } from '../linuxGuideTypes';

export const LINUX_GUIDE_EN: LinuxGuideLocaleContent = {
  header: {
    badge: 'Linux Installation Center · x86_64 (64-bit)',
    title: 'Install SecretArea on Linux',
    subtitle: 'From system preparation to installation — everything you need, step by step.',
    detectedArchHint:
      'Official Linux releases currently publish verified 64-bit x86_64 packages (.deb and .AppImage).',
  },
  progress: {
    label: 'Installation Progress',
    stageWord: 'Stage',
    completedCountLabel: 'stages completed',
    markDone: 'Mark stage complete',
    markedDone: 'Completed',
    prevStage: 'Previous stage',
    nextStage: 'Next stage',
    stages: [
      { id: 'linux-stage-1', shortTitle: 'Identify System' },
      { id: 'linux-stage-2', shortTitle: 'CPU Architecture' },
      { id: 'linux-stage-3', shortTitle: 'Prepare System' },
      { id: 'linux-stage-4', shortTitle: 'Choose Download' },
      { id: 'linux-stage-5', shortTitle: 'Install App' },
      { id: 'linux-stage-6', shortTitle: 'Launch App' },
      { id: 'linux-stage-7', shortTitle: 'Troubleshooting' },
    ],
  },
  ui: {
    copy: 'Copy',
    copied: 'Copied!',
    terminalLabel: 'Terminal',
    exampleOutputLabel: 'Example terminal prompt',
    supportedBadge: 'Official build available',
    unsupportedBadge: 'Not currently supported',
    recommendedBadge: 'Recommended for beginners',
    optionalBadge: 'Optional · Not mandatory',
    requiredLabel: 'Recommended',
    optionalLabel: 'Optional',
    architectureLabel: 'Architecture',
  },
  stage1: {
    title: 'Identify Your Linux System',
    intro:
      'Linux comes in different distributions (such as Ubuntu, Fedora, or Arch). Checking which one you are using takes less than 15 seconds and ensures you follow the exact right instructions.',
    shortcutCard: {
      title: 'How to Open the Terminal',
      description:
        'The Terminal is a text window where you paste short commands. Press this keyboard shortcut at the same time:',
      keys: ['Ctrl', 'Alt', 'T'],
      fallbackTip:
        'If nothing happens (for example on some Fedora or KDE setups), open your Applications menu, type "Terminal" or "Konsole", and click it.',
    },
    osReleaseCmd: {
      id: 'os-release',
      label: 'Check your Linux distribution and version',
      command: 'cat /etc/os-release',
      explanation:
        'This safely reads a system info file and prints the name and version of your Linux distribution (look for the NAME and VERSION_ID lines). It does not change anything on your computer.',
    },
    osReleaseExamplesTitle: 'Common distribution results you may see:',
    osReleaseExamples: [
      { distro: 'Ubuntu', family: 'Debian-based (.deb)', sampleLine: 'NAME="Ubuntu" · VERSION_ID="24.04"' },
      { distro: 'Debian', family: 'Debian-based (.deb)', sampleLine: 'NAME="Debian GNU/Linux"' },
      { distro: 'Linux Mint', family: 'Debian-based (.deb)', sampleLine: 'NAME="Linux Mint"' },
      { distro: 'Fedora', family: 'RPM-based (AppImage)', sampleLine: 'NAME="Fedora Linux"' },
      { distro: 'Arch Linux', family: 'Arch-based (AppImage)', sampleLine: 'NAME="Arch Linux"' },
      { distro: 'openSUSE', family: 'SUSE-based (AppImage)', sampleLine: 'NAME="openSUSE Tumbleweed"' },
      {
        distro: 'Other distributions',
        family: 'Pop!_OS, Zorin OS, Manjaro, etc.',
        sampleLine: 'Look at ID_LIKE= to see if it is based on ubuntu/debian',
      },
    ],
    kernelCmd: {
      id: 'uname-r',
      label: 'Check your running Linux kernel version',
      command: 'uname -r',
      explanation:
        'This prints your active Linux kernel version (for example 6.8.0-45-generic). Knowing this is helpful for troubleshooting or if you ever check hardware driver compatibility.',
    },
  },
  stage2: {
    title: 'Check Your CPU Architecture',
    intro:
      'Before downloading any package, verify your operating system’s CPU architecture so you never download an incompatible build.',
    unameCmd: {
      id: 'uname-m',
      label: 'Check your system architecture',
      command: 'uname -m',
      explanation:
        'This outputs a short identifier describing the architecture of your running Linux operating system.',
    },
    osArchImportantNoteTitle: 'Why operating system architecture matters',
    osArchImportantNoteBody:
      'It is the architecture of your installed Linux operating system (reported by uname -m) that determines which application package can run—not just the sticker on your PC. For example, a 32-bit OS installed on 64-bit hardware still requires 32-bit binaries.',
    interactivePickerLabel: 'Select the output you saw from uname -m to verify compatibility:',
    tableHeaders: {
      output: 'Terminal output',
      architecture: 'Architecture',
      choice: 'Download choice',
      status: 'Status',
    },
    rows: [
      {
        arch: 'x86_64',
        output: 'x86_64',
        architectureName: 'Linux x64 / AMD64',
        downloadChoice: 'Official x64 package (.deb or .AppImage)',
        supported: true,
        statusLabel: 'Supported',
        explanation:
          'Your system runs standard 64-bit PC Linux (x86_64 / amd64). Both official SecretArea Linux builds (.deb and .AppImage) are built for this architecture.',
      },
      {
        arch: 'aarch64',
        output: 'aarch64',
        architectureName: 'Linux ARM64',
        downloadChoice: 'No official Linux ARM64 build currently published',
        supported: false,
        statusLabel: 'Unsupported',
        explanation:
          'Official SecretArea Linux releases currently target x86_64 (64-bit Intel/AMD) only. Do not download x86_64 packages on ARM64 hardware—they cannot run natively.',
      },
      {
        arch: 'armv7l',
        output: 'armv7l',
        architectureName: 'Linux ARM 32-bit',
        downloadChoice: 'No official Linux ARM32 build available',
        supported: false,
        statusLabel: 'Unsupported',
        explanation:
          'SecretArea Desktop does not publish an ARM 32-bit (armv7l) build. Never try to run x64 or ARM64 packages on an ARM32 system, as the CPU instructions are incompatible.',
      },
    ],
  },
  stage3: {
    title: 'Prepare Your Linux System',
    intro:
      'Keeping your Linux distribution up to date before installing desktop apps helps prevent missing shared-library errors. Select your distribution below—only run commands meant for your own system.',
    safetyBannerTitle: 'Important: Do not mix package managers',
    safetyBannerBody:
      'Each Linux family has its own official package manager (apt for Ubuntu/Debian, dnf for Fedora, pacman for Arch, zypper for openSUSE). Only use the tab that matches your result from Stage 1, and only run optional developer tools if you actually need them.',
    distroPickerLabel: 'Choose your Linux distribution:',
    distros: {
      ubuntu: {
        key: 'ubuntu',
        name: 'Ubuntu / Debian / Linux Mint',
        examples: 'Also applies to Pop!_OS, Zorin OS, elementary OS, MX Linux',
        packageManager: 'apt',
        summary: 'Refresh package lists and install available system updates using apt.',
        updateCommand: {
          id: 'prep-ubuntu-update',
          label: '1. Refresh package lists and update your system (Recommended)',
          command: 'sudo apt update && sudo apt upgrade -y',
          explanation:
            'apt update refreshes the list of available software versions; apt upgrade installs updates for packages already on your computer.',
        },
        basicToolsCommand: {
          id: 'prep-ubuntu-tools',
          label: '2. Install common command-line utilities (Optional)',
          command: 'sudo apt install -y curl wget git',
          optionalBadge: 'Optional',
          explanation:
            'curl, wget, and git are standard helper tools used across many Linux workflows. You can skip this if you only want to install the .deb or .AppImage file from your browser.',
        },
        optionalToolsCommand: {
          id: 'prep-ubuntu-build',
          label: '3. Development & kernel build prerequisites (Optional — NOT required for SecretArea)',
          command: 'sudo apt install -y build-essential dkms linux-headers-$(uname -r)',
          optionalBadge: 'Developer tools · Not mandatory',
          explanation:
            'build-essential, dkms, and linux-headers are compiling/kernel-module tools for developers. They are NOT mandatory to install or run SecretArea Desktop.',
        },
        notes: [
          'Always read what apt plans to change before confirming.',
          'Do not install build-essential or kernel headers unless another tool specifically asks for them.',
        ],
      },
      fedora: {
        key: 'fedora',
        name: 'Fedora',
        examples: 'Fedora Workstation, KDE Plasma Spin, Nobara',
        packageManager: 'dnf',
        summary: 'Keep Fedora system libraries current using the official DNF package manager.',
        updateCommand: {
          id: 'prep-fedora-update',
          label: '1. Refresh metadata and upgrade installed packages (Recommended)',
          command: 'sudo dnf upgrade --refresh',
          explanation:
            'DNF checks Fedora’s official repositories for updates and prompts you with [y/N] before applying changes.',
        },
        basicToolsCommand: {
          id: 'prep-fedora-tools',
          label: '2. Install common helper utilities (Optional)',
          command: 'sudo dnf install -y curl wget git',
          optionalBadge: 'Optional',
          explanation:
            'Installs curl, wget, and git from Fedora repositories. Not required if you simply download the AppImage via your web browser.',
        },
        notes: [
          'Fedora uses .rpm packages natively; for SecretArea Desktop, use the official portable .AppImage in Stage 4 (do not attempt to install the .deb package on Fedora).',
        ],
      },
      arch: {
        key: 'arch',
        name: 'Arch Linux / Manjaro',
        examples: 'Arch Linux, EndeavourOS, Manjaro, Garuda',
        packageManager: 'pacman',
        summary: 'Perform a full system synchronization and upgrade using Pacman.',
        updateCommand: {
          id: 'prep-arch-update',
          label: '1. Synchronize and update your system (Recommended)',
          command: 'sudo pacman -Syu',
          explanation:
            'Pacman refreshes package databases and upgrades all installed packages safely together (avoid partial upgrades on Arch-based systems).',
        },
        basicToolsCommand: {
          id: 'prep-arch-tools',
          label: '2. Install common utilities (Optional)',
          command: 'sudo pacman -S --needed curl wget git',
          optionalBadge: 'Optional',
          explanation:
            'Installs curl, wget, and git only if they are not already present (--needed).',
        },
        notes: [
          'On Arch-based systems, use the official .AppImage build in Stage 4.',
        ],
      },
      opensuse: {
        key: 'opensuse',
        name: 'openSUSE',
        examples: 'openSUSE Leap & openSUSE Tumbleweed',
        packageManager: 'zypper',
        summary: 'Update repositories and packages with Zypper.',
        updateCommand: {
          id: 'prep-suse-update',
          label: '1. Refresh and update packages (openSUSE Leap)',
          command: 'sudo zypper refresh && sudo zypper update',
          explanation:
            'Refreshes repository metadata and installs official updates. Note: If you use rolling openSUSE Tumbleweed, use sudo zypper dup instead of zypper update.',
        },
        basicToolsCommand: {
          id: 'prep-suse-tools',
          label: '2. Install common utilities (Optional)',
          command: 'sudo zypper install curl wget git',
          optionalBadge: 'Optional',
          explanation:
            'Installs curl, wget, and git using openSUSE’s Zypper package manager.',
        },
        notes: [
          'openSUSE users should download the portable .AppImage build in Stage 4.',
        ],
      },
      other: {
        key: 'other',
        name: 'Other Linux Distributions',
        examples: 'Alpine, Void, Solus, Gentoo, NixOS, etc.',
        packageManager: 'Official Distro Package Manager',
        summary: 'Use your distribution’s own official package manager and documentation.',
        notes: [
          'Do not copy-paste apt, dnf, pacman, or zypper commands onto a distribution that does not use that package manager.',
          'Ensure your system is updated through your distribution’s official updater, and verify your system uses standard glibc and x86_64 architecture before using the AppImage.',
        ],
        warningNote:
          'Some specialized or non-glibc distributions (such as Alpine Linux using musl) may not support standard Electron AppImages out of the box without compatibility layers.',
      },
    },
    terminalNoticesTitle: 'Beginner’s Guide to Common Terminal Prompts & Messages',
    terminalNoticesSubtitle:
      'If this is your first time using the Terminal, read these short explanations before running commands so nothing catches you off guard.',
    terminalNotices: [
      {
        id: 'notice-yn',
        promptSnippet: 'Do you want to continue? [Y/n]',
        title: 'Confirmation prompt ([Y/n] or [y/N])',
        bullets: [
          'Press Y and then Enter to continue, or press N and then Enter to cancel.',
          'The capital letter shows the default choice (for example, in [Y/n], Y is the default; pressing Enter alone accepts it).',
          'Always read the summary above the prompt before confirming—never blindly press Y on unfamiliar commands.',
        ],
      },
      {
        id: 'notice-sudo',
        promptSnippet: '[sudo] password for username:',
        title: 'Invisible password prompt',
        bullets: [
          'Type your normal Linux user account password and press Enter.',
          'The terminal hides every character—no letters, dots, or asterisks will appear while you type. This is completely normal Linux security behavior.',
          'Double-check Caps Lock if your password is rejected.',
        ],
      },
      {
        id: 'notice-perm',
        promptSnippet: 'Permission denied',
        title: 'Permission denied',
        bullets: [
          'You tried to modify a system area or run a file that does not have execute permission yet.',
          'For an AppImage, mark it executable first with chmod +x. For system package installs (like apt install), use sudo.',
        ],
      },
      {
        id: 'notice-notfound',
        promptSnippet: 'Command not found',
        title: 'Command not found',
        bullets: [
          'Either there is a typo in the command, or that program is not installed (or you used another distribution’s package manager, such as apt on Fedora).',
          'Check spelling carefully and make sure you selected the instructions for your distribution.',
        ],
      },
      {
        id: 'notice-locate',
        promptSnippet: 'Unable to locate package',
        title: 'Unable to locate package',
        bullets: [
          'Your local package index may be outdated (run sudo apt update first), or the package name differs on your distribution.',
          'When installing a local .deb file with apt, remember the ./ prefix (e.g., sudo apt install ./SecretArea*.deb) so apt knows it is a file on disk.',
        ],
      },
      {
        id: 'notice-ssh',
        promptSnippet: 'Are you sure you want to continue connecting (yes/no/[fingerprint])?',
        title: 'SSH connection confirmation',
        bullets: [
          'This appears when connecting via SSH to a remote server for the first time.',
          'Only type yes if you recognize and trust the remote host and verified its key fingerprint. Never blindly accept unknown fingerprints.',
        ],
        isSshWarning: true,
      },
    ],
  },
  stage4: {
    title: 'Choose the Correct SecretArea Download',
    intro:
      'Every download button below links directly to the latest official release on SecretArea’s GitHub Releases—never third-party mirrors.',
    beginnerRecommendationTitle: 'Which file should beginners pick?',
    beginnerRecommendationBody:
      'If you use Ubuntu, Debian, Linux Mint, Pop!_OS, or Zorin OS on a 64-bit x86_64 PC, choose the .deb package—it integrates cleanly into your Applications menu. If you use Fedora, Arch, openSUSE, or prefer a portable single-file app, choose the .AppImage.',
    unsupportedTitle: 'No compatible official Linux build for this CPU architecture',
    unsupportedBody:
      'Based on your selection in Stage 2, your system uses an architecture without an official SecretArea Linux release.',
    unsupportedDetails: [
      'Published GitHub release assets currently include only x86_64 / amd64 (64-bit PC) Linux builds (.deb and .AppImage).',
      'Downloading an x86_64 package onto ARM64 (aarch64) or ARM 32-bit (armv7l) will fail with an architecture mismatch or exec format error.',
      'Please check back on our official release page or ask in Discord if you want updates on future architecture support.',
    ],
    switchToX64Btn: 'Switch back to x86_64 builds',
    debCard: {
      title: 'DEB Package (Installer)',
      badge: 'Debian / Ubuntu Family',
      archBadge: 'x86_64 / amd64 · 64-bit',
      compatibility: 'Ubuntu, Debian, Linux Mint, Pop!_OS, Zorin OS',
      description:
        'Official Debian package that installs SecretArea into your system and adds a shortcut in your Applications menu automatically.',
      fileName: 'SecretArea-linux-amd64.deb',
      downloadBtn: 'Download Latest .deb',
      recommendedTag: 'Best for Ubuntu / Debian',
    },
    appImageCard: {
      title: 'AppImage (Portable)',
      badge: 'Universal x86_64 Linux',
      archBadge: 'x86_64 / x64 · 64-bit',
      compatibility: 'Fedora, Arch, openSUSE, Ubuntu & other x86_64 distros',
      description:
        'Self-contained portable executable that runs without altering system packages. Ideal outside Debian-based distributions.',
      fileName: 'SecretArea-linux-x86_64.AppImage',
      downloadBtn: 'Download Latest .AppImage',
    },
    releaseSourceNote:
      'All links resolve dynamically to the latest official GitHub release for secretarea1337/secretarea-desktop.',
  },
  stage5: {
    title: 'Install SecretArea',
    intro:
      'Select the installation method matching the file you downloaded in Stage 4 and follow each numbered step carefully.',
    debMethod: {
      tabLabel: 'Method 1: .deb Package',
      title: 'Install using the .deb Package (Ubuntu / Debian / Mint)',
      subtitle: 'Follow these 5 simple steps to install cleanly using apt.',
      steps: [
        {
          title: 'Download the .deb package',
          description:
            'Click "Download Latest .deb" in Stage 4. Your browser will save SecretArea-linux-amd64.deb into your Downloads folder.',
        },
        {
          title: 'Open Terminal',
          description:
            'Press Ctrl + Alt + T on your keyboard (or open Terminal from your Applications menu).',
        },
        {
          title: 'Navigate to your Downloads folder',
          description: 'Move into the folder where your browser saved the file:',
          command: 'cd ~/Downloads',
        },
        {
          title: 'Install SecretArea with apt',
          description:
            'Run the command below. Using ./ tells apt to install the local .deb file and resolve any required system libraries automatically.',
          command: 'sudo apt install ./SecretArea*.deb',
          promptExample: '[sudo] password for username:\nDo you want to continue? [Y/n]',
          promptGuidance:
            'First type your Linux password (invisible while typing) and press Enter. When apt lists the SecretArea package and standard dependencies and asks [Y/n], verify it shows SecretArea and press Y then Enter.',
        },
        {
          title: 'Finish & locate in Applications',
          description:
            'Once the command prompt returns without errors, open your Applications menu and search for SecretArea.',
        },
      ],
      warningTitle: 'Safety tip for .deb installation',
      warningBody:
        'Do not manually extract .deb contents or move files into system folders by hand. Always let apt (or your distribution’s official Software Installer) handle installation and updates safely.',
    },
    appImageMethod: {
      tabLabel: 'Method 2: .AppImage',
      title: 'Run using the Portable .AppImage',
      subtitle: 'AppImage does not perform a traditional system installation—you simply give it execute permission and launch it.',
      steps: [
        {
          title: 'Download the .AppImage file',
          description:
            'Click "Download Latest .AppImage" in Stage 4 to save SecretArea-linux-x86_64.AppImage into your Downloads folder.',
        },
        {
          title: 'Open Terminal',
          description: 'Press Ctrl + Alt + T (or open Terminal / Konsole from your Applications menu).',
        },
        {
          title: 'Navigate to your Downloads folder',
          description: 'Change into the folder containing the downloaded AppImage:',
          command: 'cd ~/Downloads',
        },
        {
          title: 'Grant execution permission',
          description:
            'Linux blocks newly downloaded files from running as programs by default to protect you. This command marks the file as executable:',
          command: 'chmod +x SecretArea*.AppImage',
          tip: 'You can also do this without Terminal: right-click the file -> Properties -> Permissions -> enable "Allow executing file as program".',
        },
        {
          title: 'Launch SecretArea',
          description:
            'Run the AppImage directly from Terminal (or double-click it in your file manager):',
          command: './SecretArea*.AppImage',
        },
      ],
      fuseTitle: 'Note on FUSE compatibility',
      fuseBody:
        'AppImages do not require traditional package installation, though some distributions (depending on their version and setup) may require a FUSE 2 compatibility package to mount and run AppImage files. Check your distribution’s official documentation before installing FUSE packages.',
      guiPermissionTip:
        'Tip: Consider moving SecretArea-linux-x86_64.AppImage into a permanent folder like ~/Applications so you do not delete it when clearing Downloads.',
    },
  },
  stage6: {
    title: 'Launch SecretArea',
    intro: 'Your installation is ready! Here is how to open SecretArea Desktop anytime.',
    debLaunch: {
      title: 'If you installed the .deb package',
      description: 'SecretArea is registered in your desktop environment like any native app.',
      steps: [
        'Open your Applications menu (or press the Super / Windows key on your keyboard).',
        'Type SecretArea in the search bar.',
        'Click the SecretArea icon to start the application.',
      ],
    },
    appImageLaunch: {
      title: 'If you are using the .AppImage',
      description: 'Run the executable file directly from where you saved it.',
      steps: [
        'Double-click SecretArea-linux-x86_64.AppImage in your file manager (after setting execute permission in Stage 5).',
        'Or open Terminal inside the folder containing the file and run:',
      ],
      command: './SecretArea*.AppImage',
    },
    verifyTipTitle: 'First launch checklist',
    verifyTipBody:
      'Give the application a few seconds to initialize on first launch. To stay up to date in the future, always return to this official page or our official GitHub Releases.',
  },
  stage7: {
    title: 'Troubleshooting & Frequently Asked Questions',
    intro:
      'Stuck on a message or error? Click any item below to understand what it means, why it happens, and how to fix it safely.',
    labels: {
      meaning: 'What it means',
      whyItHappens: 'Why it happens',
      solution: 'Safe solution',
      whenToStop: 'When to stop & ask for support',
    },
    items: [
      {
        id: 'ts-appimage-wont-open',
        title: 'AppImage does not open',
        categoryBadge: 'AppImage',
        meaning: 'Nothing happens when double-clicking the .AppImage file, or it fails immediately in Terminal.',
        whyItHappens:
          'Either the file does not have execute permission yet, your system lacks the FUSE compatibility layer needed by the AppImage format, or you downloaded a non-x86_64 system mismatch.',
        solutionSteps: [
          'First verify your CPU architecture is x86_64 using uname -m.',
          'Run ./SecretArea*.AppImage in Terminal inside ~/Downloads so you can see the exact error message.',
          'If it says permission denied, run chmod +x SecretArea*.AppImage first.',
          'If the terminal specifically mentions FUSE / libfuse.so.2 missing, install the official FUSE 2 package documented by your distribution (never from random third-party scripts).',
        ],
        safeCommand: 'chmod +x SecretArea*.AppImage && ./SecretArea*.AppImage',
        whenToStop:
          'Stop and share the exact Terminal output in our Discord support channel if you see unfamiliar shared-library errors.',
      },
      {
        id: 'ts-permission-denied',
        title: 'Permission denied',
        categoryBadge: 'Permissions',
        meaning: 'Linux blocked your user account from executing a file or writing to a protected system folder.',
        whyItHappens:
          'Downloaded files do not carry executable bits by default, or you ran a system-level install command like apt install without sudo.',
        solutionSteps: [
          'For an AppImage, grant execute permission to the file itself with chmod +x SecretArea*.AppImage.',
          'For installing a .deb package on Ubuntu/Debian, prefix the command with sudo (sudo apt install ./SecretArea*.deb).',
          'Never run chmod 777 on system folders or blindly change permissions outside your downloaded file.',
        ],
        whenToStop:
          'If your user account is not permitted to use sudo (for example on a managed work/school PC), ask your system administrator.',
      },
      {
        id: 'ts-command-not-found',
        title: 'Command not found',
        categoryBadge: 'Terminal',
        meaning: 'Your shell could not find the program name you typed.',
        whyItHappens:
          'Common causes include a small spelling typo, forgetting ./ before a file in the current directory, or running an Ubuntu command (apt) on Fedora/Arch/openSUSE.',
        solutionSteps: [
          'Check the command spelling letter by letter.',
          'To run an AppImage in the current folder, include ./ at the start (./SecretArea*.AppImage).',
          'Make sure you are using the package manager for your own distribution (apt, dnf, pacman, or zypper).',
        ],
        whenToStop:
          'If standard commands like uname or cat fail, pause and check your shell environment or ask for help.',
      },
      {
        id: 'ts-missing-deps',
        title: 'Missing dependencies',
        categoryBadge: 'Packages',
        meaning: 'The package requires another library from your distribution’s official repositories that is not yet installed.',
        whyItHappens:
          'Your package index may be out of date, or you attempted to install the .deb with dpkg -i instead of apt install.',
        solutionSteps: [
          'On Ubuntu/Debian/Mint, always install using sudo apt install ./SecretArea*.deb instead of raw dpkg -i, because apt resolves dependencies automatically.',
          'If a previous dpkg attempt left broken dependencies, refresh and let apt repair official dependencies:',
        ],
        safeCommand: 'sudo apt update && sudo apt --fix-broken install',
        whenToStop:
          'If apt reports held broken packages or wants to remove core desktop components, press N to cancel and ask for support.',
      },
      {
        id: 'ts-install-failed',
        title: 'Package installation failed',
        categoryBadge: '.deb Install',
        meaning: 'The package manager stopped before completing installation.',
        whyItHappens:
          'The downloaded .deb file may be incomplete/corrupted, you ran the command from the wrong folder, or another software updater is running in the background.',
        solutionSteps: [
          'Confirm you are inside ~/Downloads by running pwd and ls SecretArea*.deb.',
          'Close graphical Software Center / Synaptic windows so only one package manager runs at a time.',
          'If the file size looks tiny or corrupted, delete the partial file and re-download from Stage 4.',
        ],
        whenToStop:
          'If errors mention disk space full or dpkg lock issues that persist after a reboot, seek assistance.',
      },
      {
        id: 'ts-wrong-arch',
        title: 'Wrong CPU architecture',
        categoryBadge: 'Architecture',
        meaning: 'The downloaded package was compiled for a different processor instruction set than your OS.',
        whyItHappens:
          'Official SecretArea Linux packages are built for x86_64 (amd64). Running them on aarch64 (ARM64) or armv7l (ARM32) devices (like Raspberry Pi or ARM Chromebooks) is incompatible.',
        solutionSteps: [
          'Run uname -m in Terminal to verify your exact architecture.',
          'If it prints x86_64, ensure you downloaded the official SecretArea-linux-amd64.deb or SecretArea-linux-x86_64.AppImage.',
          'If it prints aarch64 or armv7l, remove the incompatible x86_64 file—no official ARM Linux build is currently published.',
        ],
        safeCommand: 'uname -m',
        whenToStop:
          'Do not force-install with --force-architecture; unsupported ARM architectures cannot run x86_64 builds without dedicated builds.',
      },
      {
        id: 'ts-not-in-apps',
        title: 'Application does not appear in Applications',
        categoryBadge: 'Launcher',
        meaning: 'SecretArea is not showing up when you search your Applications menu.',
        whyItHappens:
          'AppImage files are portable and do not automatically register desktop icons like .deb packages do, or your desktop launcher cache has not refreshed yet after installing the .deb.',
        solutionSteps: [
          'If you downloaded the AppImage, launch it directly by double-clicking it or running ./SecretArea*.AppImage (this is normal for portable AppImages).',
          'If you installed the .deb package, log out and log back in once, or verify it installed via Terminal with which secretarea or searching SecretArea.',
        ],
        whenToStop:
          'If the .deb reported success yet neither the menu icon nor the binary can be found, share the apt install output in Discord.',
      },
      {
        id: 'ts-blank-window',
        title: 'Application opens with a blank or black window',
        categoryBadge: 'Display / GPU',
        meaning: 'SecretArea launches, but the window stays blank, black, or flickers.',
        whyItHappens:
          'GPU hardware acceleration or Wayland/X11 compositor differences on certain Linux graphics drivers can interfere with Electron’s GPU rendering.',
        solutionSteps: [
          'Ensure your system updates and graphics drivers from your distribution’s official updater are installed.',
          'Test launching from Terminal with hardware GPU acceleration disabled to see if a driver flag fixes it:',
        ],
        safeCommand: './SecretArea*.AppImage --disable-gpu',
        whenToStop:
          'If the window remains blank even with --disable-gpu, capture the Terminal log output and contact support—do not disable your system security or display server.',
      },
      {
        id: 'ts-sudo-password',
        title: 'Terminal asks for a password',
        categoryBadge: 'Beginner Notice',
        meaning: 'The Terminal shows [sudo] password for yourname: and seems to ignore what you type.',
        whyItHappens:
          'Installing packages or updating the system requires administrator approval. Linux hides keystrokes (not even asterisks appear) to prevent anyone nearby from seeing password length.',
        solutionSteps: [
          'Type your normal Linux login password carefully and press Enter.',
          'Make sure Caps Lock is off and Num Lock matches your keyboard.',
          'Note: You only need sudo for system package commands like sudo apt install—do NOT run the AppImage itself with sudo.',
        ],
        whenToStop:
          'If you forgot your account password or see "user is not in the sudoers file", stop and check with your system owner.',
      },
      {
        id: 'ts-yn-confirm',
        title: 'Terminal asks for Y/n confirmation',
        categoryBadge: 'Beginner Notice',
        meaning: 'The package manager pauses and asks Do you want to continue? [Y/n].',
        whyItHappens:
          'Your package manager is asking you to review what packages will be installed, upgraded, or removed before it modifies your system.',
        solutionSteps: [
          'Read the list of packages printed right above the question.',
          'If it looks right (for example, installing SecretArea and standard dependencies), type Y and press Enter.',
          'If anything looks unexpected (such as removing important desktop packages), type N and press Enter to cancel safely.',
        ],
        whenToStop:
          'Never blindly confirm prompts that propose removing dozens of unrelated packages.',
      },
    ],
  },
};
