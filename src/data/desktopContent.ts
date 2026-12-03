import type { Language } from '../contexts/LanguageContext';

export const DESKTOP_DOWNLOAD_URLS = {
  windows:
    'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea.exe',
  linuxDeb:
    'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-linux-amd64.deb',
  linuxAppImage:
    'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-linux-x86_64.AppImage',
  macAppleSilicon:
    'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-macOS-AppleSilicon.dmg',
  macIntel:
    'https://github.com/secretarea1337/secretarea-desktop/releases/latest/download/SecretArea-macOS-Intel.dmg',
} as const;

export type OsKey = 'windows' | 'linux' | 'macos';

export interface InstallStep {
  title: string;
  description: string;
  tip?: string;
  command?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DesktopLocaleContent {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    backHome: string;
  };
  hero: {
    kicker: string;
    title: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    platformsLabel: string;
    highlights: Array<{
      label: string;
      detail: string;
    }>;
  };
  osSelector: {
    heading: string;
    subheading: string;
    detectedBadge: string;
    tabs: {
      windows: { label: string; subtitle: string };
      linux: { label: string; subtitle: string };
      macos: { label: string; subtitle: string };
    };
  };
  windows: {
    badge: string;
    title: string;
    subtitle: string;
    fileLabel: string;
    compatibility: string;
    downloadBtn: string;
    stepsHeading: string;
    steps: InstallStep[];
    visualTitle: string;
    visualCaption: string;
    warningTitle: string;
    warningBody: string;
    warningSteps: string[];
  };
  linux: {
    badge: string;
    title: string;
    subtitle: string;
    deb: {
      title: string;
      compatibility: string;
      description: string;
      fileLabel: string;
      downloadBtn: string;
      stepsHeading: string;
      steps: InstallStep[];
      warningTitle: string;
      warningBody: string;
    };
    appImage: {
      title: string;
      compatibility: string;
      description: string;
      fileLabel: string;
      downloadBtn: string;
      stepsHeading: string;
      steps: InstallStep[];
      warningTitle: string;
      warningBody: string;
    };
    copyLabel: string;
    copiedLabel: string;
  };
  macos: {
    badge: string;
    title: string;
    subtitle: string;
    chipFinder: {
      title: string;
      subtitle: string;
      steps: string[];
      appleSiliconRule: string;
      intelRule: string;
      aboutWindowTitle: string;
      aboutChipLabel: string;
      aboutChipExample: string;
      aboutIntelLabel: string;
      aboutIntelExample: string;
    };
    appleSilicon: {
      title: string;
      compatibility: string;
      fileLabel: string;
      downloadBtn: string;
    };
    intel: {
      title: string;
      compatibility: string;
      fileLabel: string;
      downloadBtn: string;
    };
    stepsHeading: string;
    steps: InstallStep[];
    visualTitle: string;
    visualCaption: string;
    warningTitle: string;
    warningBody: string;
    warningSteps: string[];
  };
  safety: {
    title: string;
    description: string;
    points: string[];
  };
  faq: {
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  bottomCta: {
    title: string;
    description: string;
    button: string;
    discord: string;
  };
}

export const DESKTOP_CONTENT: Record<Language, DesktopLocaleContent> = {
  en: {
    seo: {
      title: 'SecretArea Desktop – Download & Installation Guide | Secret Area',
      description:
        'Download SecretArea Desktop for Windows, Linux (.deb & AppImage), and macOS (Apple Silicon & Intel). Includes beginner-friendly step-by-step installation guides and FAQs.',
    },
    nav: {
      backHome: 'Back to SecretArea',
    },
    hero: {
      kicker: 'SecretArea Desktop · Windows · Linux · macOS',
      title: 'Your Games.',
      titleAccent: 'One Desktop Experience.',
      description:
        'SecretArea Desktop brings your favorite PC games, direct tools, hardware compatibility checks, and library organization into a fast, dedicated native app built for everyday play.',
      primaryCta: 'Choose Your System',
      secondaryCta: 'Read Installation FAQ',
      platformsLabel: 'Select your operating system below to jump straight to your installer and guide:',
      highlights: [
        {
          label: 'Dedicated Native App',
          detail: 'Browse the SecretArea library and manage your setup without browser clutter.',
        },
        {
          label: 'Multi-Platform Releases',
          detail: 'Official builds for Windows, Debian/Ubuntu & Linux AppImage, and Apple Silicon & Intel Macs.',
        },
        {
          label: 'Beginner-Friendly Setup',
          detail: 'Clear numbered steps and plain-language guidance for every operating system.',
        },
      ],
    },
    osSelector: {
      heading: 'Download & Step-by-Step Setup',
      subheading:
        'Pick the operating system running on your computer. Each tab includes the permanent official download link and simple instructions from start to finish.',
      detectedBadge: 'Recommended for your device',
      tabs: {
        windows: { label: 'Windows', subtitle: 'Installer (.exe)' },
        linux: { label: 'Linux', subtitle: 'DEB & AppImage' },
        macos: { label: 'macOS', subtitle: 'Apple Silicon & Intel' },
      },
    },
    windows: {
      badge: 'Windows 10 & Windows 11 · 64-bit',
      title: 'SecretArea Desktop for Windows',
      subtitle: 'Standard guided Windows installer (.exe) with automatic shortcut creation.',
      fileLabel: 'SecretArea.exe',
      compatibility: 'Windows 10 / 11 (64-bit)',
      downloadBtn: 'Download for Windows (.exe)',
      stepsHeading: 'How to install on Windows',
      steps: [
        {
          title: 'Download the EXE installer',
          description:
            'Click the "Download for Windows (.exe)" button above. Your browser will save SecretArea.exe to your Downloads folder automatically.',
          tip: 'You can press Ctrl + J in most browsers to view your downloaded files right away.',
        },
        {
          title: 'Launch the installer',
          description:
            'Open your Downloads folder and double-click SecretArea.exe. If Windows asks whether you want to allow this app to make changes, click Yes.',
        },
        {
          title: 'Follow the installation wizard',
          description:
            'The setup wizard will guide you through choosing an installation folder (the default location works great for most users). Click Next or Install and wait a few moments while files finish copying.',
        },
        {
          title: 'Launch SecretArea Desktop',
          description:
            'When the wizard finishes, keep "Run SecretArea Desktop" checked and click Finish—or open SecretArea anytime from your Desktop shortcut or the Windows Start Menu.',
        },
      ],
      visualTitle: 'Windows Setup Flow Preview',
      visualCaption: 'Download SecretArea.exe -> Approve prompt -> Finish Wizard -> Launch App',
      warningTitle: 'If Windows SmartScreen appears',
      warningBody:
        'Because SecretArea Desktop is distributed directly from GitHub Releases rather than the Microsoft Store, Windows may show a blue "Windows protected your PC" screen on first launch.',
      warningSteps: [
        'Click "More info" under the message.',
        'Confirm the file name shows SecretArea.exe from our official link.',
        'Click "Run anyway" to start the setup wizard normally.',
      ],
    },
    linux: {
      badge: 'Linux · 64-bit (x86_64 / amd64)',
      title: 'SecretArea Desktop for Linux',
      subtitle:
        'Choose the package format built for your distribution: .deb for Ubuntu/Debian-based systems or portable .AppImage for other compatible Linux distributions.',
      deb: {
        title: 'Option 1: DEB Package',
        compatibility: 'Ubuntu, Debian & compatible distributions',
        description:
          'Best choice if you use Ubuntu, Debian, Linux Mint, Pop!_OS, Zorin OS, or another compatible Debian-based system. Installs directly into your system application menu.',
        fileLabel: 'SecretArea-linux-amd64.deb',
        downloadBtn: 'Download .deb Package',
        stepsHeading: 'How to install the DEB package',
        steps: [
          {
            title: 'Download the DEB file',
            description:
              'Click "Download .deb Package" above to save SecretArea-linux-amd64.deb into your Downloads folder.',
          },
          {
            title: 'Open with Software Installer',
            description:
              'Open your file manager, go to Downloads, and double-click SecretArea-linux-amd64.deb. If a text/archive app opens instead, right-click the file and choose "Open With Software Install" (or your system package installer).',
          },
          {
            title: 'Click Install or use your package manager',
            description:
              'Click the Install button and enter your user password when asked. Prefer using Terminal? Open Terminal in your Downloads folder and run:',
            command: 'sudo apt install ./SecretArea-linux-amd64.deb',
          },
          {
            title: 'Launch SecretArea Desktop',
            description:
              'Once installation completes, open your Applications launcher and search for SecretArea to start playing.',
          },
        ],
        warningTitle: 'Software Install not opening?',
        warningBody:
          'Some lightweight desktop environments do not associate .deb files with a graphical installer by default. Using the terminal command above with apt resolves required dependencies automatically on Ubuntu and Debian.',
      },
      appImage: {
        title: 'Option 2: AppImage',
        compatibility: 'Other compatible 64-bit Linux distributions',
        description:
          'A single self-contained file that runs directly without changing system packages. Ideal if you are not on Ubuntu/Debian or prefer portable apps.',
        fileLabel: 'SecretArea-linux-x86_64.AppImage',
        downloadBtn: 'Download AppImage',
        stepsHeading: 'How to run the AppImage',
        steps: [
          {
            title: 'Download the AppImage file',
            description:
              'Click "Download AppImage" above to save SecretArea-linux-x86_64.AppImage. You can move it to a dedicated folder such as ~/Applications so you do not delete it accidentally.',
          },
          {
            title: 'Make it executable via File Properties (No Terminal)',
            description:
              'Right-click SecretArea-linux-x86_64.AppImage, select Properties, open the Permissions tab, and enable "Allow executing file as program" (or "Executable as Program").',
          },
          {
            title: 'Or make it executable via Terminal',
            description:
              'If you prefer Terminal, navigate to the folder where the file is saved and mark it as executable with:',
            command: 'chmod +x SecretArea-linux-x86_64.AppImage',
          },
          {
            title: 'Launch the application',
            description:
              'Double-click the AppImage file in your file manager, or launch it directly from Terminal:',
            command: './SecretArea-linux-x86_64.AppImage',
          },
        ],
        warningTitle: 'AppImage does not open when double-clicked?',
        warningBody:
          'First confirm that "Allow executing file as program" is enabled in Properties. On some newer Linux releases, AppImages also require FUSE (such as libfuse2) to run.',
      },
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
    },
    macos: {
      badge: 'macOS · Apple Silicon & Intel',
      title: 'SecretArea Desktop for macOS',
      subtitle:
        'Pick the installer made for your Mac processor, open the disk image (.dmg), and drag SecretArea into your Applications folder.',
      chipFinder: {
        title: 'Not sure which Mac you have? Check in 10 seconds',
        subtitle:
          'Macs use either an Apple Silicon chip (M1, M2, M3, M4 or newer) or an older Intel processor. Follow these steps before downloading:',
        steps: [
          'Click the Apple icon () in the top-left corner of your Mac screen.',
          'Click "About This Mac".',
          'Look at the "Chip" or "Processor" line in the window that opens.',
        ],
        appleSiliconRule: 'Says "Apple M1 / M2 / M3 / M4" -> Choose Apple Silicon',
        intelRule: 'Says "Intel Core" -> Choose Intel Mac',
        aboutWindowTitle: 'About This Mac',
        aboutChipLabel: 'Chip',
        aboutChipExample: 'Apple M2 Pro',
        aboutIntelLabel: 'Processor',
        aboutIntelExample: '2.6 GHz 6-Core Intel Core i7',
      },
      appleSilicon: {
        title: 'Apple Silicon Macs',
        compatibility: 'M1, M2, M3, M4 & newer Apple Silicon Macs',
        fileLabel: 'SecretArea-macOS-AppleSilicon.dmg',
        downloadBtn: 'Download for Apple Silicon',
      },
      intel: {
        title: 'Intel Macs',
        compatibility: 'Intel Core-based Mac computers',
        fileLabel: 'SecretArea-macOS-Intel.dmg',
        downloadBtn: 'Download for Intel Mac',
      },
      stepsHeading: 'How to install on macOS',
      steps: [
        {
          title: 'Download the right DMG for your Mac',
          description:
            'Use the guide above to check your chip, then click either "Download for Apple Silicon" or "Download for Intel Mac". Wait for the .dmg file to finish downloading.',
        },
        {
          title: 'Open the DMG file',
          description:
            'Open your Downloads folder (or click the download icon in Safari/Chrome) and double-click the .dmg file. A new Finder window will appear.',
        },
        {
          title: 'Drag SecretArea into Applications',
          description:
            'Inside the DMG window, click and hold the SecretArea app icon and drag it onto the Applications folder icon right beside it. Wait a few seconds for macOS to copy the app.',
          tip: 'After copying finishes, you can close the DMG window and eject the installer drive from your Desktop or Finder sidebar.',
        },
        {
          title: 'Launch SecretArea Desktop',
          description:
            'Open Finder -> Applications and double-click SecretArea, or press Command + Space, type SecretArea, and press Return.',
        },
      ],
      visualTitle: 'macOS Installation Visual',
      visualCaption: 'Drag SecretArea Desktop -> Drop onto Applications folder -> Open from Applications',
      warningTitle: 'If macOS blocks the app on first launch',
      warningBody:
        'macOS Gatekeeper protects your Mac by checking apps downloaded outside the Mac App Store. If you see a message saying the developer cannot be verified:',
      warningSteps: [
        'Click "Done" or "Cancel" on the popup (do not move the app to Trash).',
        'Open System Settings -> Privacy & Security and scroll down to the Security section.',
        'Click "Open Anyway" next to SecretArea, enter your Mac password, and confirm Open.',
      ],
    },
    safety: {
      title: 'Official Downloads & Safety Verification',
      description:
        'Every download button on this page links directly to the permanent latest release hosted on SecretArea’s official GitHub Releases repository.',
      points: [
        'Always download SecretArea Desktop directly from secretarea.site or our verified GitHub Releases.',
        'Never run installers shared by unknown third-party websites or modified re-uploads.',
        'Need help? Join our official Discord or Telegram channels for community assistance.',
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      subheading: 'Quick answers to the most common download and installation questions.',
      items: [
        {
          question: 'Windows says "Windows protected your PC". Is the installer safe?',
          answer:
            'Yes, when downloaded directly from this official page. Windows SmartScreen displays that warning whenever an executable does not yet have a paid Microsoft EV certificate. Click "More info" and then "Run anyway" to launch the SecretArea.exe setup wizard.',
        },
        {
          question: 'How do I know if my Mac is Apple Silicon or Intel?',
          answer:
            'Click the Apple logo () at the top-left corner of your screen and choose "About This Mac". If the line says Chip: Apple M1, M2, M3, or M4, pick Apple Silicon. If it says Processor: Intel Core, pick Intel Mac.',
        },
        {
          question: 'macOS says SecretArea cannot be opened because the developer cannot be verified.',
          answer:
            'This is macOS Gatekeeper. Close the warning, open System Settings -> Privacy & Security, scroll down until you see the note about SecretArea being blocked, and click "Open Anyway". You only need to do this once.',
        },
        {
          question: 'On Linux, should I choose the DEB file or the AppImage?',
          answer:
            'If you use Ubuntu, Debian, Linux Mint, Pop!_OS, or another compatible Debian-based distribution, choose the DEB package so it integrates cleanly with your system package manager and app menu. For other compatible 64-bit Linux distributions, choose the AppImage.',
        },
        {
          question: 'Nothing happens when I double-click the Linux AppImage.',
          answer:
            'Make sure the file has permission to run as a program: right-click the AppImage -> Properties -> Permissions -> check "Allow executing file as program", or run chmod +x SecretArea-linux-x86_64.AppImage in Terminal. On newer Ubuntu/Debian systems, you may also need libfuse2 installed to run AppImages.',
        },
        {
          question: 'How do I get the latest version of SecretArea Desktop?',
          answer:
            'All download links on this page always point to our latest official release automatically. Whenever a new release is published, returning here and downloading again will give you the newest build.',
        },
      ],
    },
    bottomCta: {
      title: 'Ready to install SecretArea Desktop?',
      description: 'Jump back up to download the right installer for your computer or reach out on Discord if you need help.',
      button: 'Back to Downloads',
      discord: 'Ask on Discord',
    },
  },

  fr: {
    seo: {
      title: 'SecretArea Desktop – Téléchargement et Guide d’Installation | Secret Area',
      description:
        'Téléchargez SecretArea Desktop pour Windows, Linux (.deb et AppImage) et macOS (Apple Silicon et Intel) avec des guides simples étape par étape.',
    },
    nav: {
      backHome: 'Retour à SecretArea',
    },
    hero: {
      kicker: 'SecretArea Desktop · Windows · Linux · macOS',
      title: 'Vos Jeux.',
      titleAccent: 'Une Expérience Bureau.',
      description:
        'SecretArea Desktop réunit vos jeux PC favoris, outils directs, vérifications matérielles et votre bibliothèque dans une application de bureau rapide et dédiée.',
      primaryCta: 'Choisir votre système',
      secondaryCta: 'Voir la FAQ d’installation',
      platformsLabel: 'Sélectionnez votre système ci-dessous pour accéder directement au téléchargement et au guide :',
      highlights: [
        {
          label: 'Application Dédiée',
          detail: 'Parcourez la bibliothèque SecretArea et gérez vos jeux sans encombrement de navigateur.',
        },
        {
          label: 'Multi-Plateforme',
          detail: 'Versions officielles pour Windows, Linux (.deb & AppImage) et macOS (Apple Silicon & Intel).',
        },
        {
          label: 'Installation Guidée',
          detail: 'Étapes numérotées et explications simples adaptées aux débutants.',
        },
      ],
    },
    osSelector: {
      heading: 'Téléchargement & Guide Étape par Étape',
      subheading:
        'Choisissez le système d’exploitation de votre ordinateur. Chaque onglet contient le lien de téléchargement officiel permanent et des instructions claires.',
      detectedBadge: 'Recommandé pour votre appareil',
      tabs: {
        windows: { label: 'Windows', subtitle: 'Installateur (.exe)' },
        linux: { label: 'Linux', subtitle: 'DEB & AppImage' },
        macos: { label: 'macOS', subtitle: 'Apple Silicon & Intel' },
      },
    },
    windows: {
      badge: 'Windows 10 & Windows 11 · 64 bits',
      title: 'SecretArea Desktop pour Windows',
      subtitle: 'Installateur Windows guidé (.exe) avec création automatique du raccourci.',
      fileLabel: 'SecretArea.exe',
      compatibility: 'Windows 10 / 11 (64 bits)',
      downloadBtn: 'Télécharger pour Windows (.exe)',
      stepsHeading: 'Comment installer sur Windows',
      steps: [
        {
          title: 'Télécharger le fichier EXE',
          description:
            'Cliquez sur le bouton « Télécharger pour Windows (.exe) » ci-dessus. Votre navigateur enregistrera SecretArea.exe dans votre dossier Téléchargements.',
          tip: 'Appuyez sur Ctrl + J dans la plupart des navigateurs pour afficher vos téléchargements.',
        },
        {
          title: 'Lancer l’installateur',
          description:
            'Ouvrez votre dossier Téléchargements et double-cliquez sur SecretArea.exe. Si Windows demande l’autorisation d’apporter des modifications, cliquez sur Oui.',
        },
        {
          title: 'Suivre l’assistant d’installation',
          description:
            'L’assistant vous guide pour choisir le dossier d’installation (le dossier par défaut convient parfaitement). Cliquez sur Suivant / Installer et patientez quelques secondes.',
        },
        {
          title: 'Ouvrir SecretArea Desktop',
          description:
            'Une fois l’installation terminée, laissez « Lancer SecretArea Desktop » coché et cliquez sur Terminer, ou ouvrez l’app via le raccourci Bureau ou le menu Démarrer.',
        },
      ],
      visualTitle: 'Aperçu de l’installation Windows',
      visualCaption: 'Télécharger SecretArea.exe -> Accepter -> Terminer l’assistant -> Lancer',
      warningTitle: 'Si Windows SmartScreen s’affiche',
      warningBody:
        'Comme l’application est distribuée directement via GitHub Releases et non via le Microsoft Store, Windows peut afficher un écran bleu « Windows a protégé votre ordinateur ».',
      warningSteps: [
        'Cliquez sur « Informations complémentaires » sous le message.',
        'Vérifiez que le fichier s’appelle bien SecretArea.exe.',
        'Cliquez sur « Exécuter quand même » pour démarrer l’installation.',
      ],
    },
    linux: {
      badge: 'Linux · 64 bits (x86_64 / amd64)',
      title: 'SecretArea Desktop pour Linux',
      subtitle:
        'Choisissez le format adapté à votre distribution : .deb pour Ubuntu/Debian et dérivés, ou .AppImage portable pour les autres distributions Linux compatibles.',
      deb: {
        title: 'Option 1 : Paquet DEB',
        compatibility: 'Ubuntu, Debian et distributions compatibles',
        description:
          'Le meilleur choix pour Ubuntu, Debian, Linux Mint, Pop!_OS, Zorin OS et autres systèmes basés sur Debian. S’intègre directement au menu d’applications.',
        fileLabel: 'SecretArea-linux-amd64.deb',
        downloadBtn: 'Télécharger le paquet .deb',
        stepsHeading: 'Comment installer le paquet DEB',
        steps: [
          {
            title: 'Télécharger le fichier DEB',
            description:
              'Cliquez sur « Télécharger le paquet .deb » ci-dessus pour enregistrer SecretArea-linux-amd64.deb dans votre dossier Téléchargements.',
          },
          {
            title: 'Ouvrir avec le gestionnaire d’installation',
            description:
              'Ouvrez votre gestionnaire de fichiers, allez dans Téléchargements et double-cliquez sur SecretArea-linux-amd64.deb (ou clic droit -> Ouvrir avec Installation d’applications).',
          },
          {
            title: 'Installer via l’interface ou le gestionnaire de paquets',
            description:
              'Cliquez sur Installer et saisissez votre mot de passe si demandé. Vous préférez le Terminal ? Ouvrez-le dans Téléchargements et exécutez :',
            command: 'sudo apt install ./SecretArea-linux-amd64.deb',
          },
          {
            title: 'Lancer SecretArea Desktop',
            description:
              'Une fois l’installation terminée, ouvrez votre menu Applications et cliquez sur SecretArea.',
          },
        ],
        warningTitle: 'L’installateur graphique ne s’ouvre pas ?',
        warningBody:
          'Certains environnements n’associent pas automatiquement les fichiers .deb. La commande apt ci-dessus installe le paquet et ses dépendances sur Ubuntu et Debian.',
      },
      appImage: {
        title: 'Option 2 : AppImage',
        compatibility: 'Autres distributions Linux 64 bits compatibles',
        description:
          'Un fichier autonome exécutable sans installation système. Idéal si vous n’utilisez pas Ubuntu/Debian ou préférez le format portable.',
        fileLabel: 'SecretArea-linux-x86_64.AppImage',
        downloadBtn: 'Télécharger AppImage',
        stepsHeading: 'Comment lancer l’AppImage',
        steps: [
          {
            title: 'Télécharger le fichier AppImage',
            description:
              'Cliquez sur « Télécharger AppImage » pour enregistrer SecretArea-linux-x86_64.AppImage. Vous pouvez le déplacer dans un dossier dédié comme ~/Applications.',
          },
          {
            title: 'Rendre exécutable via les Propriétés (Sans Terminal)',
            description:
              'Faites un clic droit sur SecretArea-linux-x86_64.AppImage -> Propriétés -> onglet Permissions -> cochez « Autoriser l’exécution du fichier comme un programme ».',
          },
          {
            title: 'Ou rendre exécutable via Terminal',
            description:
              'Si vous préférez le Terminal, placez-vous dans le dossier du fichier et exécutez :',
            command: 'chmod +x SecretArea-linux-x86_64.AppImage',
          },
          {
            title: 'Lancer l’application',
            description:
              'Double-cliquez sur le fichier AppImage dans vos fichiers, ou lancez-le dans le Terminal :',
            command: './SecretArea-linux-x86_64.AppImage',
          },
        ],
        warningTitle: 'Rien ne se passe au double-clic ?',
        warningBody:
          'Vérifiez que la permission d’exécution est bien activée dans Propriétés. Sur certaines versions récentes d’Ubuntu/Debian, l’exécution d’AppImage nécessite aussi FUSE (libfuse2).',
      },
      copyLabel: 'Copier',
      copiedLabel: 'Copié',
    },
    macos: {
      badge: 'macOS · Apple Silicon & Intel',
      title: 'SecretArea Desktop pour macOS',
      subtitle:
        'Choisissez la version adaptée au processeur de votre Mac, ouvrez l’image disque (.dmg) et glissez SecretArea dans Applications.',
      chipFinder: {
        title: 'Vous ne savez pas quel Mac vous avez ? Vérifiez en 10 secondes',
        subtitle:
          'Les Mac utilisent soit une puce Apple Silicon (M1, M2, M3, M4 ou plus récente), soit un processeur Intel plus ancien :',
        steps: [
          'Cliquez sur le menu Pomme () tout en haut à gauche de votre écran.',
          'Cliquez sur « À propos de ce Mac ».',
          'Regardez la ligne « Puce » ou « Processeur » dans la fenêtre affichée.',
        ],
        appleSiliconRule: 'Affiche « Apple M1 / M2 / M3 / M4 » -> Choisir Apple Silicon',
        intelRule: 'Affiche « Intel Core » -> Choisir Intel Mac',
        aboutWindowTitle: 'À propos de ce Mac',
        aboutChipLabel: 'Puce',
        aboutChipExample: 'Apple M2 Pro',
        aboutIntelLabel: 'Processeur',
        aboutIntelExample: 'Intel Core i7 6 cœurs à 2,6 GHz',
      },
      appleSilicon: {
        title: 'Mac Apple Silicon',
        compatibility: 'Mac M1, M2, M3, M4 et puces Apple Silicon récentes',
        fileLabel: 'SecretArea-macOS-AppleSilicon.dmg',
        downloadBtn: 'Télécharger (Apple Silicon)',
      },
      intel: {
        title: 'Mac Intel',
        compatibility: 'Ordinateurs Mac avec processeur Intel Core',
        fileLabel: 'SecretArea-macOS-Intel.dmg',
        downloadBtn: 'Télécharger (Intel Mac)',
      },
      stepsHeading: 'Comment installer sur macOS',
      steps: [
        {
          title: 'Télécharger le bon fichier DMG',
          description:
            'Vérifiez votre puce avec le guide ci-dessus, puis cliquez sur Apple Silicon ou Intel Mac pour télécharger le fichier .dmg.',
        },
        {
          title: 'Ouvrir le fichier DMG',
          description:
            'Ouvrez votre dossier Téléchargements et double-cliquez sur le fichier .dmg téléchargé pour monter l’image disque.',
        },
        {
          title: 'Glisser SecretArea dans Applications',
          description:
            'Dans la fenêtre qui s’ouvre, faites glisser l’icône SecretArea directement sur le dossier Applications juste à côté.',
          tip: 'Une fois la copie terminée, fermez la fenêtre et éjectez le disque d’installation depuis le Finder ou le Bureau.',
        },
        {
          title: 'Lancer SecretArea Desktop',
          description:
            'Ouvrez Finder -> Applications et double-cliquez sur SecretArea, ou utilisez Spotlight (Cmd + Espace).',
        },
      ],
      visualTitle: 'Schéma d’installation macOS',
      visualCaption: 'Glisser SecretArea -> Déposer dans Applications -> Ouvrir depuis Applications',
      warningTitle: 'Si macOS bloque l’ouverture la première fois',
      warningBody:
        'macOS Gatekeeper vérifie les applications téléchargées hors du Mac App Store. Si un message indique que le développeur ne peut pas être vérifié :',
      warningSteps: [
        'Cliquez sur « OK » ou « Annuler » (ne placez pas l’application dans la Corbeille).',
        'Ouvrez Réglages Système -> Confidentialité et sécurité et descendez jusqu’à la section Sécurité.',
        'Cliquez sur « Ouvrir quand même » à côté de SecretArea et confirmez.',
      ],
    },
    safety: {
      title: 'Téléchargements Officiels & Sécurité',
      description:
        'Tous les boutons de cette page pointent directement vers la dernière version officielle sur le dépôt GitHub Releases de SecretArea.',
      points: [
        'Téléchargez toujours SecretArea Desktop depuis secretarea.site ou notre dépôt GitHub officiel.',
        'N’exécutez jamais de fichiers partagés sur des sites tiers inconnus.',
        'Besoin d’aide ? Rejoignez nos canaux officiels Discord ou Telegram.',
      ],
    },
    faq: {
      heading: 'Questions Fréquentes',
      subheading: 'Réponses simples aux problèmes d’installation les plus courants.',
      items: [
        {
          question: 'Windows affiche « Windows a protégé votre ordinateur ». Est-ce normal ?',
          answer:
            'Oui. Windows SmartScreen affiche cet avertissement lorsqu’un installateur téléchargé depuis Internet n’a pas encore de certificat EV payant. Cliquez sur « Informations complémentaires » puis sur « Exécuter quand même ».',
        },
        {
          question: 'Comment savoir si mon Mac utilise Apple Silicon ou Intel ?',
          answer:
            'Cliquez sur le logo Apple () en haut à gauche -> « À propos de ce Mac ». S’il est écrit Apple M1, M2, M3 ou M4, prenez Apple Silicon. S’il est écrit Intel Core, prenez Intel Mac.',
        },
        {
          question: 'macOS refuse d’ouvrir l’application (développeur non vérifié). Que faire ?',
          answer:
            'Ouvrez Réglages Système -> Confidentialité et sécurité, descendez jusqu’à la section Sécurité et cliquez sur « Ouvrir quand même » à côté de SecretArea. Cela n’est nécessaire qu’au premier lancement.',
        },
        {
          question: 'Sur Linux, dois-je choisir le fichier DEB ou AppImage ?',
          answer:
            'Choisissez .deb si vous êtes sur Ubuntu, Debian, Linux Mint, Pop!_OS ou une distribution compatible basée sur Debian. Pour les autres distributions Linux 64 bits compatibles, choisissez AppImage.',
        },
        {
          question: 'Mon fichier AppImage ne se lance pas quand je double-clique dessus.',
          answer:
            'Vérifiez les permissions : clic droit -> Propriétés -> Permissions -> cochez « Autoriser l’exécution du fichier comme un programme », ou exécutez chmod +x SecretArea-linux-x86_64.AppImage dans le Terminal.',
        },
        {
          question: 'Comment obtenir la dernière mise à jour de SecretArea Desktop ?',
          answer:
            'Les liens sur cette page pointent automatiquement vers la dernière version officielle publiée.',
        },
      ],
    },
    bottomCta: {
      title: 'Prêt à installer SecretArea Desktop ?',
      description: 'Remontez pour télécharger l’installateur adapté à votre appareil ou contactez-nous sur Discord.',
      button: 'Retour aux téléchargements',
      discord: 'Aide sur Discord',
    },
  },

  es: {
    seo: {
      title: 'SecretArea Desktop – Descarga y Guía de Instalación | Secret Area',
      description:
        'Descarga SecretArea Desktop para Windows, Linux (.deb y AppImage) y macOS (Apple Silicon e Intel) con guías paso a paso para principiantes.',
    },
    nav: {
      backHome: 'Volver a SecretArea',
    },
    hero: {
      kicker: 'SecretArea Desktop · Windows · Linux · macOS',
      title: 'Tus Juegos.',
      titleAccent: 'Una Experiencia de Escritorio.',
      description:
        'SecretArea Desktop reúne tus juegos de PC favoritos, herramientas directas, comprobaciones de hardware y biblioteca en una aplicación nativa rápida diseñada para jugar sin complicaciones.',
      primaryCta: 'Elegir tu sistema',
      secondaryCta: 'Ver preguntas frecuentes',
      platformsLabel: 'Selecciona tu sistema operativo abajo para ir directo al instalador y la guía:',
      highlights: [
        {
          label: 'App Nativa Dedicada',
          detail: 'Explora el catálogo de SecretArea y organiza tus juegos fuera del navegador.',
        },
        {
          label: 'Versiones Multiplataforma',
          detail: 'Compilaciones oficiales para Windows, Linux (.deb y AppImage) y macOS (Apple Silicon e Intel).',
        },
        {
          label: 'Guías para Principiantes',
          detail: 'Pasos numerados y lenguaje claro para cada sistema operativo.',
        },
      ],
    },
    osSelector: {
      heading: 'Descarga y Configuración Paso a Paso',
      subheading:
        'Elige el sistema operativo de tu computadora. Cada pestaña incluye el enlace oficial permanente y pasos claros de principio a fin.',
      detectedBadge: 'Recomendado para tu dispositivo',
      tabs: {
        windows: { label: 'Windows', subtitle: 'Instalador (.exe)' },
        linux: { label: 'Linux', subtitle: 'DEB y AppImage' },
        macos: { label: 'macOS', subtitle: 'Apple Silicon e Intel' },
      },
    },
    windows: {
      badge: 'Windows 10 y Windows 11 · 64 bits',
      title: 'SecretArea Desktop para Windows',
      subtitle: 'Instalador guiado para Windows (.exe) con acceso directo automático.',
      fileLabel: 'SecretArea.exe',
      compatibility: 'Windows 10 / 11 (64 bits)',
      downloadBtn: 'Descargar para Windows (.exe)',
      stepsHeading: 'Cómo instalar en Windows',
      steps: [
        {
          title: 'Descarga el archivo EXE',
          description:
            'Haz clic en el botón «Descargar para Windows (.exe)» arriba. Tu navegador guardará SecretArea.exe en tu carpeta de Descargas.',
          tip: 'Puedes pulsar Ctrl + J en la mayoría de navegadores para ver tus descargas al instante.',
        },
        {
          title: 'Abre el instalador',
          description:
            'Abre tu carpeta de Descargas y haz doble clic en SecretArea.exe. Si Windows pregunta si deseas permitir cambios en el dispositivo, haz clic en Sí.',
        },
        {
          title: 'Sigue el asistente de instalación',
          description:
            'El asistente te guiará paso a paso (la carpeta predeterminada funciona bien para la mayoría). Haz clic en Siguiente / Instalar y espera unos segundos.',
        },
        {
          title: 'Inicia SecretArea Desktop',
          description:
            'Al finalizar, deja marcada la opción «Ejecutar SecretArea Desktop» y pulsa Finalizar, o ábrela desde el Escritorio o el menú Inicio.',
        },
      ],
      visualTitle: 'Vista previa de instalación en Windows',
      visualCaption: 'Descargar SecretArea.exe -> Aceptar -> Completar asistente -> Abrir aplicación',
      warningTitle: 'Si aparece Windows SmartScreen',
      warningBody:
        'Como la aplicación se distribuye directamente desde GitHub Releases y no desde Microsoft Store, Windows puede mostrar la pantalla azul «Windows protegió tu PC».',
      warningSteps: [
        'Haz clic en «Más información» debajo del mensaje.',
        'Verifica que el archivo sea SecretArea.exe.',
        'Haz clic en «Ejecutar de todas formas» para continuar con la instalación.',
      ],
    },
    linux: {
      badge: 'Linux · 64 bits (x86_64 / amd64)',
      title: 'SecretArea Desktop para Linux',
      subtitle:
        'Elige el formato compatible con tu distribución: .deb para Ubuntu/Debian y compatibles, o .AppImage portátil para otras distribuciones Linux compatibles.',
      deb: {
        title: 'Opción 1: Paquete DEB',
        compatibility: 'Ubuntu, Debian y distribuciones compatibles',
        description:
          'La mejor opción si usas Ubuntu, Debian, Linux Mint, Pop!_OS, Zorin OS o sistemas compatibles basados en Debian. Se integra en tu menú de aplicaciones.',
        fileLabel: 'SecretArea-linux-amd64.deb',
        downloadBtn: 'Descargar paquete .deb',
        stepsHeading: 'Cómo instalar el paquete DEB',
        steps: [
          {
            title: 'Descarga el archivo DEB',
            description:
              'Haz clic en «Descargar paquete .deb» arriba para guardar SecretArea-linux-amd64.deb en tu carpeta de Descargas.',
          },
          {
            title: 'Ábrelo con el instalador de software',
            description:
              'Abre tu gestor de archivos, ve a Descargas y haz doble clic en SecretArea-linux-amd64.deb (o clic derecho -> Abrir con Instalación de software).',
          },
          {
            title: 'Instala con el gestor de paquetes',
            description:
              'Haz clic en Instalar e introduce tu contraseña si se solicita. Si prefieres usar la Terminal en tu carpeta Descargas, ejecuta:',
            command: 'sudo apt install ./SecretArea-linux-amd64.deb',
          },
          {
            title: 'Abre SecretArea Desktop',
            description:
              'Al terminar, abre el menú de aplicaciones de tu sistema y busca SecretArea.',
          },
        ],
        warningTitle: '¿No abre el instalador gráfico?',
        warningBody:
          'Algunos escritorios no asocian .deb automáticamente. El comando apt anterior instala el paquete y sus dependencias en Ubuntu y Debian.',
      },
      appImage: {
        title: 'Opción 2: AppImage',
        compatibility: 'Otras distribuciones Linux de 64 bits compatibles',
        description:
          'Un único archivo ejecutable portátil que funciona sin instalar paquetes en el sistema. Ideal si no usas Ubuntu/Debian.',
        fileLabel: 'SecretArea-linux-x86_64.AppImage',
        downloadBtn: 'Descargar AppImage',
        stepsHeading: 'Cómo ejecutar el AppImage',
        steps: [
          {
            title: 'Descarga el archivo AppImage',
            description:
              'Haz clic en «Descargar AppImage» arriba para guardar SecretArea-linux-x86_64.AppImage. Puedes moverlo a una carpeta fija como ~/Applications.',
          },
          {
            title: 'Hazlo ejecutable en Propiedades (Sin Terminal)',
            description:
              'Haz clic derecho en SecretArea-linux-x86_64.AppImage -> Propiedades -> pestaña Permisos -> activa «Permitir ejecutar el archivo como un programa».',
          },
          {
            title: 'O hazlo ejecutable desde Terminal',
            description:
              'Si prefieres usar Terminal, entra en la carpeta donde está el archivo y ejecuta:',
            command: 'chmod +x SecretArea-linux-x86_64.AppImage',
          },
          {
            title: 'Inicia la aplicación',
            description:
              'Haz doble clic sobre el archivo AppImage en tu gestor de archivos, o ejecútalo desde la Terminal:',
            command: './SecretArea-linux-x86_64.AppImage',
          },
        ],
        warningTitle: '¿No se abre al hacer doble clic?',
        warningBody:
          'Asegúrate de haber activado el permiso de ejecución en Propiedades. En algunas versiones recientes de Ubuntu/Debian también puede hacer falta FUSE (libfuse2).',
      },
      copyLabel: 'Copiar',
      copiedLabel: 'Copiado',
    },
    macos: {
      badge: 'macOS · Apple Silicon e Intel',
      title: 'SecretArea Desktop para macOS',
      subtitle:
        'Descarga la versión para el procesador de tu Mac, abre el archivo .dmg y arrastra SecretArea a la carpeta Aplicaciones.',
      chipFinder: {
        title: '¿No sabes qué Mac tienes? Compruébalo en 10 segundos',
        subtitle:
          'Los Mac usan un chip Apple Silicon (M1, M2, M3, M4 o posterior) o un procesador Intel anterior:',
        steps: [
          'Haz clic en el menú Apple () en la esquina superior izquierda de la pantalla.',
          'Selecciona «Acerca de este Mac».',
          'Revisa la línea «Chip» o «Procesador».',
        ],
        appleSiliconRule: 'Dice «Apple M1 / M2 / M3 / M4» -> Elige Apple Silicon',
        intelRule: 'Dice «Intel Core» -> Elige Intel Mac',
        aboutWindowTitle: 'Acerca de este Mac',
        aboutChipLabel: 'Chip',
        aboutChipExample: 'Apple M2 Pro',
        aboutIntelLabel: 'Procesador',
        aboutIntelExample: 'Intel Core i7 6 núcleos a 2,6 GHz',
      },
      appleSilicon: {
        title: 'Mac Apple Silicon',
        compatibility: 'M1, M2, M3, M4 y Macs Apple Silicon recientes',
        fileLabel: 'SecretArea-macOS-AppleSilicon.dmg',
        downloadBtn: 'Descargar para Apple Silicon',
      },
      intel: {
        title: 'Mac Intel',
        compatibility: 'Computadoras Mac con procesador Intel Core',
        fileLabel: 'SecretArea-macOS-Intel.dmg',
        downloadBtn: 'Descargar para Intel Mac',
      },
      stepsHeading: 'Cómo instalar en macOS',
      steps: [
        {
          title: 'Descarga el archivo DMG correcto',
          description:
            'Usa la guía anterior para confirmar tu chip y descarga Apple Silicon o Intel Mac.',
        },
        {
          title: 'Abre el archivo DMG',
          description:
            'Abre tu carpeta de Descargas y haz doble clic en el archivo .dmg para abrir la ventana del instalador.',
        },
        {
          title: 'Arrastra SecretArea a Aplicaciones',
          description:
            'Arrastra el icono de SecretArea directamente sobre el acceso directo de la carpeta Aplicaciones que aparece junto a él.',
          tip: 'Cuando termine de copiarse, cierra la ventana y expulsa el disco de instalación desde el Finder o el Escritorio.',
        },
        {
          title: 'Inicia SecretArea Desktop',
          description:
            'Abre Finder -> Aplicaciones y haz doble clic en SecretArea, o búscalo con Spotlight (Cmd + Espacio).',
        },
      ],
      visualTitle: 'Guía visual de macOS',
      visualCaption: 'Arrastrar SecretArea -> Soltar en Aplicaciones -> Abrir desde Aplicaciones',
      warningTitle: 'Si macOS bloquea la app al abrirla por primera vez',
      warningBody:
        'macOS Gatekeeper verifica aplicaciones descargadas fuera de la Mac App Store. Si indica que no se puede verificar al desarrollador:',
      warningSteps: [
        'Haz clic en «Listo» o «Cancelar» (no la envíes al Basurero).',
        'Abre Ajustes del Sistema -> Privacidad y seguridad y baja hasta Seguridad.',
        'Haz clic en «Abrir de todos modos» junto a SecretArea y confirma.',
      ],
    },
    safety: {
      title: 'Descargas Oficiales y Seguridad',
      description:
        'Cada enlace en esta página apunta directamente a la última versión oficial alojada en GitHub Releases de SecretArea.',
      points: [
        'Descarga siempre SecretArea Desktop desde secretarea.site o nuestro GitHub oficial.',
        'No ejecutes instaladores redistribuidos en sitios externos desconocidos.',
        '¿Necesitas ayuda? Únete a nuestra comunidad oficial en Discord o Telegram.',
      ],
    },
    faq: {
      heading: 'Preguntas Frecuentes',
      subheading: 'Soluciones rápidas a los problemas de instalación más habituales.',
      items: [
        {
          question: 'Windows muestra «Windows protegió tu PC». ¿Es seguro?',
          answer:
            'Sí, siempre que lo descargues desde esta página oficial. SmartScreen aparece cuando un ejecutable nuevo no tiene certificado EV de pago. Haz clic en «Más información» y luego en «Ejecutar de todas formas».',
        },
        {
          question: '¿Cómo sé si mi Mac es Apple Silicon o Intel?',
          answer:
            'Pulsa el logo de Apple () arriba a la izquierda -> «Acerca de este Mac». Si dice Apple M1, M2, M3 o M4, elige Apple Silicon. Si dice Intel Core, elige Intel Mac.',
        },
        {
          question: 'macOS dice que no puede verificar al desarrollador. ¿Qué hago?',
          answer:
            'Abre Ajustes del Sistema -> Privacidad y seguridad, baja hasta Seguridad y pulsa «Abrir de todos modos» junto a SecretArea. Solo es necesario la primera vez.',
        },
        {
          question: 'En Linux, ¿elijo el paquete DEB o AppImage?',
          answer:
            'Elige .deb si usas Ubuntu, Debian, Linux Mint, Pop!_OS u otra distribución compatible basada en Debian. Para otras distribuciones Linux de 64 bits compatibles, elige AppImage.',
        },
        {
          question: 'No pasa nada al hacer doble clic en el AppImage de Linux.',
          answer:
            'Comprueba que tenga permiso de ejecución: clic derecho -> Propiedades -> Permisos -> «Permitir ejecutar como programa», o ejecuta chmod +x SecretArea-linux-x86_64.AppImage en Terminal.',
        },
        {
          question: '¿Cómo obtengo la versión más reciente de SecretArea Desktop?',
          answer:
            'Todos los enlaces de esta página descargan automáticamente la última versión oficial disponible.',
        },
      ],
    },
    bottomCta: {
      title: '¿Listo para instalar SecretArea Desktop?',
      description: 'Vuelve arriba para descargar el instalador de tu sistema o pídenos ayuda en Discord.',
      button: 'Volver a las descargas',
      discord: 'Ayuda en Discord',
    },
  },

  ar: {
    seo: {
      title: 'تطبيق SecretArea Desktop – التحميل ودليل التثبيت | Secret Area',
      description:
        'حمّل تطبيق SecretArea Desktop لأنظمة Windows وLinux (.deb وAppImage) وmacOS (Apple Silicon وIntel) مع شروحات تثبيت مبسطة خطوة بخطوة.',
    },
    nav: {
      backHome: 'العودة إلى SecretArea',
    },
    hero: {
      kicker: 'SecretArea Desktop · ويندوز · لينكس · ماك',
      title: 'ألعابك المفضلة.',
      titleAccent: 'في تجربة سطح مكتب واحدة.',
      description:
        'يجمع تطبيق SecretArea Desktop مكتبة ألعاب الحاسوب والأدوات المباشرة وفحص توافق العتاد في تطبيق مخصص وسريع يمنحك تجربة لعب مريحة خارج المتصفح.',
      primaryCta: 'اختر نظام تشغيلك',
      secondaryCta: 'الأسئلة الشائعة للتثبيت',
      platformsLabel: 'اختر نظام التشغيل الخاص بجهازك للانتقال مباشرة إلى رابط التحميل ودليل التثبيت:',
      highlights: [
        {
          label: 'تطبيق سطح مكتب مخصص',
          detail: 'تصفح مكتبة SecretArea ونظّم أدواتك بسرعة ودون ازدحام المتصفح.',
        },
        {
          label: 'يدعم جميع الأنظمة',
          detail: 'إصدارات رسمية لأنظمة Windows وLinux (.deb وAppImage) وmacOS (Apple Silicon وIntel).',
        },
        {
          label: 'شرح مبسط للمبتدئين',
          detail: 'خطوات مرقمة ولغة واضحة تناسب الجميع دون خبرة تقنية مسبقة.',
        },
      ],
    },
    osSelector: {
      heading: 'التحميل ودليل التثبيت خطوة بخطوة',
      subheading:
        'اختر نظام التشغيل المثبت على جهازك. يحتوي كل تبويب على رابط التحميل الرسمي الدائم وتعليمات واضحة من التحميل حتى التشغيل.',
      detectedBadge: 'موصى به لجهازك',
      tabs: {
        windows: { label: 'ويندوز', subtitle: 'مثبت (.exe)' },
        linux: { label: 'لينكس', subtitle: 'DEB و AppImage' },
        macos: { label: 'ماك (macOS)', subtitle: 'Apple Silicon و Intel' },
      },
    },
    windows: {
      badge: 'Windows 10 و Windows 11 · نواة 64-بت',
      title: 'SecretArea Desktop لنظام ويندوز',
      subtitle: 'مثبت ويندوز قياسي (.exe) يقوم بإعداد البرنامج وإنشاء اختصار التشغيل تلقائياً.',
      fileLabel: 'SecretArea.exe',
      compatibility: 'Windows 10 / 11 (64-بت)',
      downloadBtn: 'تحميل لنظام ويندوز (.exe)',
      stepsHeading: 'طريقة التثبيت على ويندوز',
      steps: [
        {
          title: 'تنزيل ملف التثبيت EXE',
          description:
            'اضغط على زر «تحميل لنظام ويندوز (.exe)» في الأعلى. سيقوم المتصفح بحفظ الملف SecretArea.exe داخل مجلد التنزيلات (Downloads) تلقائياً.',
          tip: 'يمكنك الضغط على Ctrl + J في معظم المتصفحات لفتح قائمة التنزيلات فوراً.',
        },
        {
          title: 'تشغيل برنامج التثبيت',
          description:
            'افتح مجلد التنزيلات واضغط ضغطاً مزدوجاً على SecretArea.exe. إذا طلب ويندوز السماح للتطبيق بإجراء تغييرات على جهازك، اضغط على نعم (Yes).',
        },
        {
          title: 'اتّباع معالج التثبيت',
          description:
            'سيظهر معالج التثبيت أمامك. يمكنك الإبقاء على مسار التثبيت الافتراضي، ثم الضغط على Next أو Install والانتظار بضع ثوانٍ حتى يكتمل نسخ الملفات.',
        },
        {
          title: 'تشغيل SecretArea Desktop',
          description:
            'عند انتهاء المعالج، اترك خيار تشغيل التطبيق محدداً واضغط Finish، أو افتحه لاحقاً من أيقونة سطح المكتب أو قائمة ابدأ (Start).',
        },
      ],
      visualTitle: 'ملخص خطوات التثبيت على ويندوز',
      visualCaption: 'تحميل SecretArea.exe -> الموافقة -> إتمام المعالج -> تشغيل التطبيق',
      warningTitle: 'إذا ظهر تنبيه Windows SmartScreen',
      warningBody:
        'لأن التطبيق يُنشر مباشرة عبر GitHub Releases وليس عبر متجر مايكروسوفت، قد يعرض ويندوز رسالة زرقاء بعنوان «Windows protected your PC» عند التشغيل لأول مرة.',
      warningSteps: [
        'اضغط على «More info» (مزيد من المعلومات) أسفل الرسالة.',
        'تأكد من أن اسم الملف هو SecretArea.exe المحمّل من رابطنا الرسمي.',
        'اضغط على «Run anyway» (التشغيل على أي حال) لبدء التثبيت بشكل طبيعي.',
      ],
    },
    linux: {
      badge: 'لينكس · نواة 64-بت (x86_64 / amd64)',
      title: 'SecretArea Desktop لنظام لينكس',
      subtitle:
        'اختر الصيغة المناسبة لتوزيعتك: حزمة .deb لأنظمة أوبونتو وديبيان المتوافقة، أو ملف .AppImage المحمول للتوزيعات المتوافقة الأخرى.',
      deb: {
        title: 'الخيار الأول: حزمة DEB',
        compatibility: 'Ubuntu و Debian والتوزيعات المتوافقة',
        description:
          'الخيار الأفضل لمستخدمي Ubuntu وDebian وLinux Mint وPop!_OS والتوزيعات المبنية على ديبيان. يثبّت التطبيق مباشرة داخل قائمة البرامج.',
        fileLabel: 'SecretArea-linux-amd64.deb',
        downloadBtn: 'تحميل حزمة .deb',
        stepsHeading: 'طريقة تثبيت حزمة DEB',
        steps: [
          {
            title: 'تنزيل ملف DEB',
            description:
              'اضغط على «تحميل حزمة .deb» في الأعلى لحفظ الملف SecretArea-linux-amd64.deb في مجلد التنزيلات.',
          },
          {
            title: 'الفتح عبر مثبت البرامج',
            description:
              'افتح مدير الملفات وانتقل إلى التنزيلات، ثم اضغط ضغطاً مزدوجاً على SecretArea-linux-amd64.deb (أو بزر الفأرة الأيمن -> فتح بواسطة مثبت البرامج Software Install).',
          },
          {
            title: 'التثبيت عبر الواجهة أو مدير الحزم',
            description:
              'اضغط على زر Install وأدخل كلمة مرور الحساب عند الطلب. وإذا كنت تفضل الطرفية (Terminal) داخل مجلد التنزيلات، شغّل الأمر:',
            command: 'sudo apt install ./SecretArea-linux-amd64.deb',
          },
          {
            title: 'تشغيل SecretArea Desktop',
            description:
              'بعد انتهاء التثبيت، افتح قائمة التطبيقات وابحث عن SecretArea لتشغيله.',
          },
        ],
        warningTitle: 'لم يفتح مثبت البرامج الرسومي؟',
        warningBody:
          'بعض بيئات سطح المكتب لا تربط ملفات .deb بالمثبت الرسومي تلقائياً. استخدام أمر apt أعلاه يثبّت الحزمة ومتطلباتها تلقائياً على Ubuntu وDebian.',
      },
      appImage: {
        title: 'الخيار الثاني: AppImage',
        compatibility: 'توزيعات لينكس 64-بت المتوافقة الأخرى',
        description:
          'ملف واحد يعمل مباشرة دون الحاجة لتثبيت حزم نظام، مناسب لبقية توزيعات لينكس المتوافقة بمعمارية x86_64.',
        fileLabel: 'SecretArea-linux-x86_64.AppImage',
        downloadBtn: 'تحميل AppImage',
        stepsHeading: 'طريقة تشغيل ملف AppImage',
        steps: [
          {
            title: 'تنزيل ملف AppImage',
            description:
              'اضغط على «تحميل AppImage» لحفظ الملف SecretArea-linux-x86_64.AppImage. يفضل نقله إلى مجلد ثابت مثل ~/Applications حتى لا يُحذف بالخطأ.',
          },
          {
            title: 'تفعيل صلاحية التشغيل من الخصائص (بدون طرفية)',
            description:
              'اضغط بزر الفأرة الأيمن على SecretArea-linux-x86_64.AppImage -> خصائص (Properties) -> الأذونات (Permissions) -> فعّل خيار «السماح بتشغيل الملف كبرنامج».',
          },
          {
            title: 'أو تفعيل صلاحية التشغيل عبر الطرفية',
            description:
              'إذا كنت تفضل استخدام الطرفية (Terminal)، افتحها في مجلد الملف ونفّذ الأمر:',
            command: 'chmod +x SecretArea-linux-x86_64.AppImage',
          },
          {
            title: 'تشغيل التطبيق',
            description:
              'اضغط ضغطاً مزدوجاً على ملف AppImage في مدير الملفات، أو شغّله من الطرفية بالأمر:',
            command: './SecretArea-linux-x86_64.AppImage',
          },
        ],
        warningTitle: 'لا يفتح الملف عند الضغط المزدوج؟',
        warningBody:
          'تأكد أولاً من تفعيل خيار «السماح بتشغيل الملف كبرنامج» من خصائص الملف. في بعض إصدارات لينكس الحديثة قد يتطلب تشغيل AppImage توفر مكتبة FUSE (مثل libfuse2).',
      },
      copyLabel: 'نسخ',
      copiedLabel: 'تم النسخ',
    },
    macos: {
      badge: 'macOS · معالجات Apple Silicon و Intel',
      title: 'SecretArea Desktop لنظام macOS',
      subtitle:
        'اختر النسخة المناسبة لمعالج جهازك Mac، ثم افتح ملف .dmg واسحب أيقونة SecretArea إلى مجلد التطبيقات.',
      chipFinder: {
        title: 'لا تعرف نوع معالج جهازك Mac؟ تحقق خلال 10 ثوانٍ',
        subtitle:
          'تعمل أجهزة Mac إما بمعالج Apple Silicon (مثل M1 أو M2 أو M3 أو M4 والأحدث) أو بمعالج Intel الأقدم:',
        steps: [
          'اضغط على شعار Apple () في الزاوية العلوية من الشاشة.',
          'اختر «حول هذا الـ Mac» (About This Mac).',
          'انظر إلى سطر «الشريحة» (Chip) أو «المعالج» (Processor).',
        ],
        appleSiliconRule: 'إذا ظهر Apple M1 / M2 / M3 / M4 -> اختر Apple Silicon',
        intelRule: 'إذا ظهر Intel Core -> اختر Intel Mac',
        aboutWindowTitle: 'حول هذا الـ Mac',
        aboutChipLabel: 'الشريحة (Chip)',
        aboutChipExample: 'Apple M2 Pro',
        aboutIntelLabel: 'المعالج (Processor)',
        aboutIntelExample: '2.6 GHz 6-Core Intel Core i7',
      },
      appleSilicon: {
        title: 'أجهزة Mac بمعالج Apple Silicon',
        compatibility: 'M1 و M2 و M3 و M4 والإصدارات الأحدث المتوافقة',
        fileLabel: 'SecretArea-macOS-AppleSilicon.dmg',
        downloadBtn: 'تحميل لـ Apple Silicon',
      },
      intel: {
        title: 'أجهزة Mac بمعالج Intel',
        compatibility: 'أجهزة Mac المزودة بمعالجات Intel Core',
        fileLabel: 'SecretArea-macOS-Intel.dmg',
        downloadBtn: 'تحميل لـ Intel Mac',
      },
      stepsHeading: 'طريقة التثبيت على macOS',
      steps: [
        {
          title: 'تنزيل ملف DMG المناسب لجهازك',
          description:
            'تحقق من نوع الشريحة باستخدام الدليل أعلاه، ثم اضغط على زر Apple Silicon أو Intel Mac وانتظر اكتمال تنزيل ملف .dmg.',
        },
        {
          title: 'فتح ملف DMG',
          description:
            'افتح مجلد التنزيلات (Downloads) واضغط ضغطاً مزدوجاً على ملف .dmg لفتح نافذة المثبت.',
        },
        {
          title: 'سحب SecretArea إلى مجلد Applications',
          description:
            'اسحب أيقونة تطبيق SecretArea وأفلتها فوق مجلد Applications (التطبيقات) المجاور لها وانتظر ثوانٍ حتى يكتمل النسخ.',
          tip: 'بعد انتهاء النسخ، يمكنك إغلاق النافذة وإخراج قرص التثبيت (Eject) من Finder أو سطح المكتب.',
        },
        {
          title: 'تشغيل SecretArea Desktop',
          description:
            'افتح Finder -> Applications واضغط ضغطاً مزدوجاً على SecretArea، أو استخدم بحث Spotlight عبر Command + Space.',
        },
      ],
      visualTitle: 'توضيح التثبيت على macOS',
      visualCaption: 'اسحب SecretArea -> أفلت في مجلد Applications -> افتح من التطبيقات',
      warningTitle: 'إذا منع نظام macOS فتح التطبيق في المرة الأولى',
      warningBody:
        'يفحص نظام الحماية Gatekeeper التطبيقات المحمّلة من خارج متجر Mac App Store. إذا ظهرت رسالة تفيد بتعذر التحقق من المطور:',
      warningSteps: [
        'اضغط على «تم» (Done) أو «إلغاء» دون نقل التطبيق إلى سلة المهملات.',
        'افتح إعدادات النظام (System Settings) -> الخصوصية والأمان (Privacy & Security) وانزل إلى قسم الأمان.',
        'اضغط على «الفتح على أي حال» (Open Anyway) بجانب SecretArea وأكّد كلمة المرور.',
      ],
    },
    safety: {
      title: 'التحميل الرسمي والتحقق من الأمان',
      description:
        'جميع أزرار التحميل في هذه الصفحة توجهك مباشرة إلى أحدث إصدار رسمي على مستودع GitHub Releases الخاص بـ SecretArea.',
      points: [
        'احرص دائماً على تحميل SecretArea Desktop من موقع secretarea.site أو صفحة GitHub الرسمية فقط.',
        'تجنب تشغيل أي ملفات تثبيت منشورة على مواقع خارجية غير موثوقة.',
        'تحتاج مساعدة إضافية؟ انضم إلى مجتمعنا الرسمي على ديسكورد أو تيليجرام.',
      ],
    },
    faq: {
      heading: 'الأسئلة الشائعة',
      subheading: 'إجابات واضحة لأكثر أسئلة ومشاكل التثبيت شيوعاً.',
      items: [
        {
          question: 'يعرض ويندوز رسالة «Windows protected your PC»، هل الملف آمن؟',
          answer:
            'نعم عند التحميل من هذه الصفحة الرسمية. تظهر شاشة SmartScreen لأي ملف تنفيذي جديد من خارج متجر مايكروسوفت. اضغط على «More info» ثم «Run anyway» لبدء التثبيت.',
        },
        {
          question: 'كيف أعرف هل جهازي Mac يعمل بمعالج Apple Silicon أم Intel؟',
          answer:
            'اضغط على شعار Apple () في أعلى الشاشة واختر «حول هذا الـ Mac». إذا رأيت Apple M1 أو M2 أو M3 أو M4 فاختر Apple Silicon، وإذا رأيت Intel Core فاختر Intel Mac.',
        },
        {
          question: 'يقول macOS إنه تعذر التحقق من المطور عند فتح التطبيق. ما الحل؟',
          answer:
            'افتح إعدادات النظام -> الخصوصية والأمان، وانزل للأسفل لتجد تنبيه SecretArea ثم اضغط «Open Anyway» (الفتح على أي حال). يلزم هذا الإجراء في المرة الأولى فقط.',
        },
        {
          question: 'على نظام لينكس، هل أختار ملف DEB أم AppImage؟',
          answer:
            'اختر ملف .deb إذا كنت تستخدم Ubuntu أو Debian أو Linux Mint أو Pop!_OS أو أي توزيعة متوافقة مبنية على ديبيان. وللتوزيعات المتوافقة الأخرى بمعمارية 64-بت اختر AppImage.',
        },
        {
          question: 'لا يحدث شيء عند الضغط المزدوج على ملف AppImage في لينكس.',
          answer:
            'تأكد من تفعيل صلاحية التشغيل كبرنامج: زر الفأرة الأيمن -> خصائص -> الأذونات -> السماح بتشغيل الملف كبرنامج، أو نفّذ chmod +x SecretArea-linux-x86_64.AppImage في الطرفية.',
        },
        {
          question: 'كيف أحصل على أحدث إصدار من SecretArea Desktop؟',
          answer:
            'تشير جميع روابط التحميل في هذه الصفحة تلقائياً إلى أحدث إصدار رسمي منشور على GitHub Releases.',
        },
      ],
    },
    bottomCta: {
      title: 'جاهز لتثبيت SecretArea Desktop؟',
      description: 'عد للأعلى لتحميل النسخة المناسبة لجهازك أو تواصل معنا على ديسكورد إذا احتجت لأي مساعدة.',
      button: 'العودة إلى روابط التحميل',
      discord: 'اسأل على ديسكورد',
    },
  },
};
