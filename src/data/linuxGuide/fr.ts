import type { LinuxGuideLocaleContent } from '../linuxGuideTypes';

export const LINUX_GUIDE_FR: LinuxGuideLocaleContent = {
  header: {
    badge: 'Centre d’Installation Linux · x86_64 (64 bits)',
    title: 'Installer SecretArea sur Linux',
    subtitle: 'De la préparation du système à l’installation — tout ce dont vous avez besoin, étape par étape.',
    detectedArchHint:
      'Les versions officielles Linux publient actuellement des paquets 64 bits x86_64 vérifiés (.deb et .AppImage).',
  },
  progress: {
    label: 'Progression de l’installation',
    stageWord: 'Étape',
    completedCountLabel: 'étapes terminées',
    markDone: 'Marquer comme terminé',
    markedDone: 'Terminé',
    prevStage: 'Étape précédente',
    nextStage: 'Étape suivante',
    stages: [
      { id: 'linux-stage-1', shortTitle: 'Identifier le système' },
      { id: 'linux-stage-2', shortTitle: 'Architecture CPU' },
      { id: 'linux-stage-3', shortTitle: 'Préparer le système' },
      { id: 'linux-stage-4', shortTitle: 'Choisir le fichier' },
      { id: 'linux-stage-5', shortTitle: 'Installer l’app' },
      { id: 'linux-stage-6', shortTitle: 'Lancer l’app' },
      { id: 'linux-stage-7', shortTitle: 'Dépannage & FAQ' },
    ],
  },
  ui: {
    copy: 'Copier',
    copied: 'Copié !',
    terminalLabel: 'Terminal',
    exampleOutputLabel: 'Exemple de message dans le terminal',
    supportedBadge: 'Version officielle disponible',
    unsupportedBadge: 'Non pris en charge actuellement',
    recommendedBadge: 'Recommandé pour les débutants',
    optionalBadge: 'Optionnel · Non obligatoire',
    requiredLabel: 'Recommandé',
    optionalLabel: 'Optionnel',
    architectureLabel: 'Architecture',
  },
  stage1: {
    title: 'Identifier votre système Linux',
    intro:
      'Linux existe en plusieurs distributions (comme Ubuntu, Fedora ou Arch). Identifier la vôtre prend moins de 15 secondes et vous évite d’exécuter de mauvaises commandes.',
    shortcutCard: {
      title: 'Comment ouvrir le Terminal',
      description:
        'Le Terminal est une fenêtre texte où vous collez de courtes commandes. Appuyez simultanément sur ce raccourci clavier :',
      keys: ['Ctrl', 'Alt', 'T'],
      fallbackTip:
        'Si rien ne s’ouvre (par exemple sur certaines configurations Fedora ou KDE), ouvrez votre menu Applications, tapez « Terminal » ou « Konsole » et cliquez dessus.',
    },
    osReleaseCmd: {
      id: 'os-release',
      label: 'Vérifier votre distribution Linux et sa version',
      command: 'cat /etc/os-release',
      explanation:
        'Cette commande lit sans danger un fichier d’information système et affiche le nom et la version de votre distribution (regardez les lignes NAME et VERSION_ID). Elle ne modifie rien.',
    },
    osReleaseExamplesTitle: 'Exemples courants que vous pouvez voir :',
    osReleaseExamples: [
      { distro: 'Ubuntu', family: 'Base Debian (.deb)', sampleLine: 'NAME="Ubuntu" · VERSION_ID="24.04"' },
      { distro: 'Debian', family: 'Base Debian (.deb)', sampleLine: 'NAME="Debian GNU/Linux"' },
      { distro: 'Linux Mint', family: 'Base Debian (.deb)', sampleLine: 'NAME="Linux Mint"' },
      { distro: 'Fedora', family: 'Base RPM (AppImage)', sampleLine: 'NAME="Fedora Linux"' },
      { distro: 'Arch Linux', family: 'Base Arch (AppImage)', sampleLine: 'NAME="Arch Linux"' },
      { distro: 'openSUSE', family: 'Base SUSE (AppImage)', sampleLine: 'NAME="openSUSE Tumbleweed"' },
      {
        distro: 'Autres distributions',
        family: 'Pop!_OS, Zorin OS, Manjaro, etc.',
        sampleLine: 'Vérifiez ID_LIKE= pour savoir si elle dérive d’ubuntu/debian',
      },
    ],
    kernelCmd: {
      id: 'uname-r',
      label: 'Afficher la version du noyau Linux actif',
      command: 'uname -r',
      explanation:
        'Affiche la version du noyau (kernel) Linux en cours d’exécution (ex. 6.8.0-45-generic). Utile en cas de diagnostic ou pour vérifier la compatibilité matérielle.',
    },
  },
  stage2: {
    title: 'Vérifier l’architecture de votre processeur (CPU)',
    intro:
      'Avant de télécharger un fichier, vérifiez l’architecture de votre système d’exploitation afin de ne jamais télécharger un paquet incompatible.',
    unameCmd: {
      id: 'uname-m',
      label: 'Vérifier l’architecture de votre système',
      command: 'uname -m',
      explanation:
        'Affiche un identifiant court indiquant l’architecture du système d’exploitation Linux installé.',
    },
    osArchImportantNoteTitle: 'Pourquoi l’architecture du système d’exploitation est déterminante',
    osArchImportantNoteBody:
      'C’est l’architecture du système d’exploitation Linux installé (affichée par uname -m) qui détermine quel paquet peut s’exécuter — pas uniquement le matériel. Par exemple, un système 32 bits installé sur un processeur 64 bits ne peut pas lancer de binaires 64 bits.',
    interactivePickerLabel: 'Sélectionnez le résultat affiché par uname -m pour vérifier la compatibilité :',
    tableHeaders: {
      output: 'Résultat Terminal',
      architecture: 'Architecture',
      choice: 'Choix de téléchargement',
      status: 'Statut',
    },
    rows: [
      {
        arch: 'x86_64',
        output: 'x86_64',
        architectureName: 'Linux x64 / AMD64',
        downloadChoice: 'Paquet x64 officiel (.deb ou .AppImage)',
        supported: true,
        statusLabel: 'Compatible',
        explanation:
          'Votre système fonctionne en Linux PC 64 bits standard (x86_64 / amd64). Les deux formats officiels SecretArea (.deb et .AppImage) sont conçus pour cette architecture.',
      },
      {
        arch: 'aarch64',
        output: 'aarch64',
        architectureName: 'Linux ARM64',
        downloadChoice: 'Aucune version Linux ARM64 officielle publiée pour le moment',
        supported: false,
        statusLabel: 'Non pris en charge',
        explanation:
          'Les versions officielles de SecretArea pour Linux ciblent actuellement uniquement x86_64 (Intel/AMD 64 bits). Ne téléchargez pas les paquets x86_64 sur un appareil ARM64 : ils sont incompatibles.',
      },
      {
        arch: 'armv7l',
        output: 'armv7l',
        architectureName: 'Linux ARM 32 bits',
        downloadChoice: 'Aucune version Linux ARM32 officielle disponible',
        supported: false,
        statusLabel: 'Non pris en charge',
        explanation:
          'SecretArea Desktop ne publie pas de version ARM 32 bits (armv7l). N’essayez jamais d’installer un paquet x64 ou ARM64 sur un système ARM32.',
      },
    ],
  },
  stage3: {
    title: 'Préparer votre système Linux',
    intro:
      'Mettre à jour votre système avant d’installer une application de bureau permet d’éviter la plupart des erreurs de bibliothèques manquantes. Sélectionnez uniquement votre distribution ci-dessous.',
    safetyBannerTitle: 'Important : ne mélangez pas les gestionnaires de paquets',
    safetyBannerBody:
      'Chaque famille Linux utilise son propre outil officiel (apt pour Ubuntu/Debian, dnf pour Fedora, pacman pour Arch, zypper pour openSUSE). N’utilisez que l’onglet correspondant à votre résultat de l’étape 1 et n’installez les outils de développement optionnels que si vous en avez besoin.',
    distroPickerLabel: 'Choisissez votre distribution Linux :',
    distros: {
      ubuntu: {
        key: 'ubuntu',
        name: 'Ubuntu / Debian / Linux Mint',
        examples: 'Valable aussi pour Pop!_OS, Zorin OS, elementary OS, MX Linux',
        packageManager: 'apt',
        summary: 'Actualisez la liste des paquets et installez les mises à jour avec apt.',
        updateCommand: {
          id: 'prep-ubuntu-update',
          label: '1. Actualiser et mettre à jour le système (Recommandé)',
          command: 'sudo apt update && sudo apt upgrade -y',
          explanation:
            'apt update actualise les informations sur les paquets disponibles ; apt upgrade installe les mises à jour système disponibles.',
        },
        basicToolsCommand: {
          id: 'prep-ubuntu-tools',
          label: '2. Installer les outils courants en ligne de commande (Optionnel)',
          command: 'sudo apt install -y curl wget git',
          optionalBadge: 'Optionnel',
          explanation:
            'curl, wget et git sont des utilitaires courants dans de nombreux workflows Linux. Vous pouvez ignorer cette commande si vous téléchargez directement depuis votre navigateur.',
        },
        optionalToolsCommand: {
          id: 'prep-ubuntu-build',
          label: '3. Prérequis de compilation et noyau (Optionnel — NON requis pour SecretArea)',
          command: 'sudo apt install -y build-essential dkms linux-headers-$(uname -r)',
          optionalBadge: 'Outils développeur · Non obligatoire',
          explanation:
            'build-essential, dkms et linux-headers sont des outils de compilation et de modules noyau. Ils ne sont PAS nécessaires pour installer ou lancer SecretArea.',
        },
        notes: [
          'Lisez toujours la liste des changements affichée par apt avant de confirmer.',
          'N’installez pas build-essential ou les en-têtes du noyau sauf si un autre outil vous le demande explicitement.',
        ],
      },
      fedora: {
        key: 'fedora',
        name: 'Fedora',
        examples: 'Fedora Workstation, KDE Plasma Spin, Nobara',
        packageManager: 'dnf',
        summary: 'Mettez à jour vos bibliothèques système via le gestionnaire officiel DNF.',
        updateCommand: {
          id: 'prep-fedora-update',
          label: '1. Actualiser et mettre à jour Fedora (Recommandé)',
          command: 'sudo dnf upgrade --refresh',
          explanation:
            'DNF vérifie les dépôts officiels Fedora et vous demandera confirmation avant d’installer les mises à jour.',
        },
        basicToolsCommand: {
          id: 'prep-fedora-tools',
          label: '2. Installer les utilitaires de base (Optionnel)',
          command: 'sudo dnf install -y curl wget git',
          optionalBadge: 'Optionnel',
          explanation:
            'Installe curl, wget et git depuis les dépôts Fedora. Facultatif pour lancer l’AppImage.',
        },
        notes: [
          'Fedora utilise les paquets .rpm en natif ; pour SecretArea Desktop, utilisez le fichier .AppImage officiel à l’étape 4 (n’essayez pas d’installer le .deb sur Fedora).',
        ],
      },
      arch: {
        key: 'arch',
        name: 'Arch Linux / Manjaro',
        examples: 'Arch Linux, EndeavourOS, Manjaro, Garuda',
        packageManager: 'pacman',
        summary: 'Effectuez une mise à jour complète du système avec Pacman.',
        updateCommand: {
          id: 'prep-arch-update',
          label: '1. Synchroniser et mettre à jour le système (Recommandé)',
          command: 'sudo pacman -Syu',
          explanation:
            'Pacman actualise les dépôts et met à niveau tous les paquets ensemble de manière cohérente (évitez les mises à jour partielles sur Arch).',
        },
        basicToolsCommand: {
          id: 'prep-arch-tools',
          label: '2. Installer les outils courants (Optionnel)',
          command: 'sudo pacman -S --needed curl wget git',
          optionalBadge: 'Optionnel',
          explanation:
            'Installe curl, wget et git uniquement s’ils ne sont pas déjà installés (--needed).',
        },
        notes: [
          'Sur les systèmes basés sur Arch, utilisez la version officielle .AppImage à l’étape 4.',
        ],
      },
      opensuse: {
        key: 'opensuse',
        name: 'openSUSE',
        examples: 'openSUSE Leap et openSUSE Tumbleweed',
        packageManager: 'zypper',
        summary: 'Mettez à jour vos dépôts et paquets avec Zypper.',
        updateCommand: {
          id: 'prep-suse-update',
          label: '1. Actualiser et mettre à jour les paquets (openSUSE Leap)',
          command: 'sudo zypper refresh && sudo zypper update',
          explanation:
            'Actualise les dépôts et installe les mises à jour officielles. Note : si vous utilisez openSUSE Tumbleweed, utilisez sudo zypper dup à la place de zypper update.',
        },
        basicToolsCommand: {
          id: 'prep-suse-tools',
          label: '2. Installer les outils courants (Optionnel)',
          command: 'sudo zypper install curl wget git',
          optionalBadge: 'Optionnel',
          explanation:
            'Installe curl, wget et git via le gestionnaire officiel Zypper.',
        },
        notes: [
          'Les utilisateurs d’openSUSE doivent télécharger le fichier portable .AppImage à l’étape 4.',
        ],
      },
      other: {
        key: 'other',
        name: 'Autres distributions Linux',
        examples: 'Alpine, Void, Solus, Gentoo, NixOS, etc.',
        packageManager: 'Gestionnaire officiel de la distribution',
        summary: 'Utilisez le gestionnaire de paquets et la documentation officiels de votre distribution.',
        notes: [
          'N’exécutez pas de commandes apt, dnf, pacman ou zypper sur une distribution qui n’utilise pas cet outil.',
          'Mettez votre système à jour via votre outil officiel et vérifiez que votre système utilise bien glibc et l’architecture x86_64 avant d’utiliser l’AppImage.',
        ],
        warningNote:
          'Certaines distributions spécialisées sans glibc standard (comme Alpine Linux avec musl) peuvent ne pas exécuter les AppImages Electron standard sans couche de compatibilité.',
      },
    },
    terminalNoticesTitle: 'Comprendre les questions et messages courants du Terminal',
    terminalNoticesSubtitle:
      'Si vous débutez avec le Terminal, lisez ces repères simples avant de lancer des commandes.',
    terminalNotices: [
      {
        id: 'notice-yn',
        promptSnippet: 'Do you want to continue? [Y/n]',
        title: 'Demande de confirmation ([Y/n] ou [y/N])',
        bullets: [
          'Tapez Y puis Entrée pour continuer, ou N puis Entrée pour annuler.',
          'La lettre majuscule indique le choix par défaut (dans [Y/n], appuyer simplement sur Entrée accepte Oui).',
          'Lisez toujours la liste affichée au-dessus avant de confirmer — n’appuyez jamais sur Y aveuglément sur des commandes inconnues.',
        ],
      },
      {
        id: 'notice-sudo',
        promptSnippet: '[sudo] password for username:',
        title: 'Saisie du mot de passe invisible',
        bullets: [
          'Tapez votre mot de passe de session Linux habituel puis appuyez sur Entrée.',
          'Par sécurité, le Terminal n’affiche ni caractères, ni points, ni astérisques pendant la frappe : c’est tout à fait normal.',
          'Vérifiez que la touche Verr. Maj (Caps Lock) n’est pas activée.',
        ],
      },
      {
        id: 'notice-perm',
        promptSnippet: 'Permission denied',
        title: 'Permission denied (Permission refusée)',
        bullets: [
          'Vous tentez de modifier un dossier système sans droits administrateur ou d’exécuter un fichier sans permission d’exécution.',
          'Pour un AppImage, utilisez chmod +x. Pour installer un paquet système (apt install), utilisez sudo.',
        ],
      },
      {
        id: 'notice-notfound',
        promptSnippet: 'Command not found',
        title: 'Command not found (Commande introuvable)',
        bullets: [
          'Il y a une faute de frappe dans la commande, le programme n’est pas installé, ou vous utilisez la commande d’une autre distribution (par ex. apt sur Fedora).',
          'Vérifiez l’orthographe exacte et assurez-vous d’avoir choisi votre distribution.',
        ],
      },
      {
        id: 'notice-locate',
        promptSnippet: 'Unable to locate package',
        title: 'Unable to locate package (Paquet introuvable)',
        bullets: [
          'Votre liste de paquets n’est pas à jour (lancez sudo apt update d’abord) ou le nom du paquet diffère.',
          'Pour installer un fichier .deb local avec apt, n’oubliez pas le préfixe ./ (ex. sudo apt install ./SecretArea*.deb).',
        ],
      },
      {
        id: 'notice-ssh',
        promptSnippet: 'Are you sure you want to continue connecting (yes/no/[fingerprint])?',
        title: 'Confirmation de connexion SSH',
        bullets: [
          'Ce message apparaît lors d’une première connexion SSH vers un serveur distant.',
          'Ne tapez yes que si vous connaissez et faites confiance au serveur et avez vérifié son empreinte. N’acceptez jamais une empreinte inconnue à l’aveugle.',
        ],
        isSshWarning: true,
      },
    ],
  },
  stage4: {
    title: 'Choisir le bon téléchargement SecretArea',
    intro:
      'Chaque bouton ci-dessous pointe directement vers la dernière version officielle publiée sur GitHub Releases de SecretArea — sans jamais figer de numéro de version.',
    beginnerRecommendationTitle: 'Quel fichier choisir si vous débutez ?',
    beginnerRecommendationBody:
      'Si vous utilisez Ubuntu, Debian, Linux Mint, Pop!_OS ou Zorin OS sur un PC 64 bits x86_64, choisissez le paquet .deb : il s’intègre proprement au menu Applications. Si vous utilisez Fedora, Arch, openSUSE ou préférez un fichier portable, choisissez .AppImage.',
    unsupportedTitle: 'Aucune version Linux officielle compatible pour cette architecture CPU',
    unsupportedBody:
      'D’après votre sélection à l’étape 2, votre système utilise une architecture pour laquelle aucune version Linux officielle de SecretArea n’est publiée.',
    unsupportedDetails: [
      'Les fichiers officiels publiés sur GitHub Releases ciblent uniquement Linux x86_64 / amd64 (PC 64 bits) en formats .deb et .AppImage.',
      'Télécharger un paquet x86_64 sur ARM64 (aarch64) ou ARM 32 bits (armv7l) échouera avec une erreur d’architecture incompatible.',
      'Revenez consulter nos versions officielles ou rejoignez notre Discord pour suivre la prise en charge future d’autres architectures.',
    ],
    switchToX64Btn: 'Revenir aux fichiers x86_64',
    debCard: {
      title: 'Paquet DEB (Installateur)',
      badge: 'Famille Debian / Ubuntu',
      archBadge: 'x86_64 / amd64 · 64 bits',
      compatibility: 'Ubuntu, Debian, Linux Mint, Pop!_OS, Zorin OS',
      description:
        'Paquet officiel Debian qui installe SecretArea sur votre système et crée automatiquement un raccourci dans votre menu Applications.',
      fileName: 'SecretArea-linux-amd64.deb',
      downloadBtn: 'Télécharger le dernier .deb',
      recommendedTag: 'Idéal sur Ubuntu / Debian',
    },
    appImageCard: {
      title: 'AppImage (Portable)',
      badge: 'Linux x86_64 universel',
      archBadge: 'x86_64 / x64 · 64 bits',
      compatibility: 'Fedora, Arch, openSUSE, Ubuntu et autres distributions x86_64',
      description:
        'Exécutable portable autonome qui fonctionne sans modifier les paquets système. Recommandé hors des distributions Debian.',
      fileName: 'SecretArea-linux-x86_64.AppImage',
      downloadBtn: 'Télécharger le dernier .AppImage',
    },
    releaseSourceNote:
      'Tous les liens pointent automatiquement vers la dernière version officielle sur github.com/secretarea1337/secretarea-desktop.',
  },
  stage5: {
    title: 'Installer SecretArea',
    intro:
      'Choisissez la méthode correspondant au fichier téléchargé à l’étape 4 et suivez chaque étape numérotée.',
    debMethod: {
      tabLabel: 'Méthode 1 : Paquet .deb',
      title: 'Installer via le paquet .deb (Ubuntu / Debian / Mint)',
      subtitle: 'Suivez ces 5 étapes simples pour installer proprement avec apt.',
      steps: [
        {
          title: 'Télécharger le paquet .deb',
          description:
            'Cliquez sur « Télécharger le dernier .deb » à l’étape 4 pour enregistrer SecretArea-linux-amd64.deb dans votre dossier Téléchargements.',
        },
        {
          title: 'Ouvrir le Terminal',
          description:
            'Appuyez sur Ctrl + Alt + T (ou ouvrez Terminal depuis votre menu Applications).',
        },
        {
          title: 'Aller dans votre dossier Téléchargements',
          description: 'Placez-vous dans le dossier où le navigateur a enregistré le fichier (Downloads / Téléchargements selon la langue système) :',
          command: 'cd ~/Downloads',
          tip: 'Si votre système Linux utilise un dossier nommé « Téléchargements » au lieu de « Downloads », exécutez cd ~/Téléchargements.',
        },
        {
          title: 'Installer SecretArea avec apt',
          description:
            'Exécutez la commande ci-dessous. Le préfixe ./ indique à apt d’installer le fichier local et de gérer les dépendances système automatiquement :',
          command: 'sudo apt install ./SecretArea*.deb',
          promptExample: '[sudo] password for username:\nDo you want to continue? [Y/n]',
          promptGuidance:
            'Saisissez d’abord votre mot de passe Linux (invisible à l’écran) puis Entrée. Lorsqu’apt affiche SecretArea et ses dépendances et demande [Y/n], vérifiez que SecretArea apparaît puis tapez Y et Entrée.',
        },
        {
          title: 'Ouvrir depuis le menu Applications',
          description:
            'Une fois l’invite revenue sans erreur, ouvrez votre menu Applications et recherchez SecretArea.',
        },
      ],
      warningTitle: 'Conseil de sécurité pour l’installation .deb',
      warningBody:
        'N’extrayez pas manuellement le contenu du .deb et ne déplacez pas de fichiers dans les dossiers système à la main. Laissez toujours apt (ou l’installateur graphique officiel) gérer l’installation.',
    },
    appImageMethod: {
      tabLabel: 'Méthode 2 : .AppImage',
      title: 'Lancer via le fichier portable .AppImage',
      subtitle: 'Un AppImage ne s’installe pas comme un paquet classique : il suffit de lui donner la permission d’exécution et de le lancer.',
      steps: [
        {
          title: 'Télécharger le fichier .AppImage',
          description:
            'Cliquez sur « Télécharger le dernier .AppImage » à l’étape 4 pour enregistrer SecretArea-linux-x86_64.AppImage.',
        },
        {
          title: 'Ouvrir le Terminal',
          description: 'Appuyez sur Ctrl + Alt + T (ou ouvrez Terminal / Konsole depuis le menu Applications).',
        },
        {
          title: 'Aller dans le dossier du fichier',
          description: 'Déplacez-vous dans votre dossier Téléchargements (ou cd ~/Téléchargements si votre système est en français) :',
          command: 'cd ~/Downloads',
        },
        {
          title: 'Accorder la permission d’exécution',
          description:
            'Par sécurité, Linux empêche les fichiers téléchargés de s’exécuter automatiquement comme programmes. Cette commande autorise l’exécution :',
          command: 'chmod +x SecretArea*.AppImage',
          tip: 'Sans Terminal : clic droit sur le fichier -> Propriétés -> Permissions -> cochez « Autoriser l’exécution du fichier comme un programme ».',
        },
        {
          title: 'Lancer SecretArea',
          description:
            'Démarrez l’AppImage directement depuis le Terminal (ou double-cliquez dessus dans votre gestionnaire de fichiers) :',
          command: './SecretArea*.AppImage',
        },
      ],
      fuseTitle: 'Note sur la compatibilité FUSE',
      fuseBody:
        'Un AppImage ne nécessite pas d’installation de paquet traditionnelle, mais certaines distributions (selon leur version et le format AppImage) peuvent nécessiter un paquet de compatibilité FUSE 2 pour monter et exécuter le fichier. Consultez la documentation officielle de votre distribution avant d’installer FUSE.',
      guiPermissionTip:
        'Astuce : déplacez SecretArea-linux-x86_64.AppImage dans un dossier dédié comme ~/Applications afin de ne pas l’effacer par erreur.',
    },
  },
  stage6: {
    title: 'Lancer SecretArea',
    intro: 'Tout est prêt ! Voici comment ouvrir SecretArea Desktop à tout moment.',
    debLaunch: {
      title: 'Si vous avez installé le paquet .deb',
      description: 'SecretArea est intégré au menu de votre bureau comme toute application native.',
      steps: [
        'Ouvrez le menu Applications (ou appuyez sur la touche Super / Windows).',
        'Tapez SecretArea dans la barre de recherche.',
        'Cliquez sur l’icône SecretArea pour démarrer l’application.',
      ],
    },
    appImageLaunch: {
      title: 'Si vous utilisez le fichier .AppImage',
      description: 'Lancez le fichier exécutable directement depuis l’endroit où vous l’avez enregistré.',
      steps: [
        'Double-cliquez sur SecretArea-linux-x86_64.AppImage dans votre gestionnaire de fichiers (après avoir activé chmod +x à l’étape 5).',
        'Ou ouvrez un Terminal dans son dossier et lancez :',
      ],
      command: './SecretArea*.AppImage',
    },
    verifyTipTitle: 'Vérification au premier lancement',
    verifyTipBody:
      'Patientez quelques secondes lors du premier démarrage. Pour obtenir les futures mises à jour, revenez toujours sur cette page officielle ou sur nos GitHub Releases officielles.',
  },
  stage7: {
    title: 'Dépannage et Questions Fréquentes',
    intro:
      'Un message d’erreur ou un blocage ? Cliquez sur un problème ci-dessous pour comprendre sa signification, sa cause et la solution sûre.',
    labels: {
      meaning: 'Ce que cela signifie',
      whyItHappens: 'Pourquoi cela arrive',
      solution: 'Solution sûre',
      whenToStop: 'Quand s’arrêter et demander de l’aide',
    },
    items: [
      {
        id: 'ts-appimage-wont-open',
        title: 'L’AppImage ne s’ouvre pas',
        categoryBadge: 'AppImage',
        meaning: 'Rien ne se passe au double-clic sur le fichier .AppImage ou il se ferme aussitôt.',
        whyItHappens:
          'Le fichier n’a pas encore la permission d’exécution, il manque la couche FUSE sur votre distribution, ou votre processeur n’est pas x86_64.',
        solutionSteps: [
          'Vérifiez d’abord votre architecture avec uname -m (elle doit afficher x86_64).',
          'Lancez ./SecretArea*.AppImage dans le Terminal pour lire le message exact.',
          'Si vous voyez Permission denied, lancez d’abord chmod +x SecretArea*.AppImage.',
          'Si le Terminal indique explicitement que FUSE / libfuse.so.2 est manquant, installez le paquet FUSE 2 documenté officiellement pour votre distribution.',
        ],
        safeCommand: 'chmod +x SecretArea*.AppImage && ./SecretArea*.AppImage',
        whenToStop:
          'Arrêtez et partagez la sortie exacte du Terminal sur notre Discord si une bibliothèque système inconnue manque.',
      },
      {
        id: 'ts-permission-denied',
        title: 'Permission denied (Permission refusée)',
        categoryBadge: 'Permissions',
        meaning: 'Linux a bloqué l’exécution du fichier ou l’accès à un dossier protégé.',
        whyItHappens:
          'Les fichiers téléchargés n’ont pas le droit d’exécution par défaut, ou vous avez lancé apt install sans sudo.',
        solutionSteps: [
          'Pour l’AppImage, ajoutez la permission d’exécution avec chmod +x SecretArea*.AppImage.',
          'Pour le paquet .deb sur Ubuntu/Debian, utilisez sudo devant apt install.',
          'N’appliquez jamais chmod 777 sur des dossiers système.',
        ],
        whenToStop:
          'Si votre compte n’a pas le droit d’utiliser sudo (PC professionnel ou scolaire géré), contactez votre administrateur.',
      },
      {
        id: 'ts-command-not-found',
        title: 'Command not found (Commande introuvable)',
        categoryBadge: 'Terminal',
        meaning: 'Le Terminal ne reconnaît pas le nom de la commande saisie.',
        whyItHappens:
          'Faute de frappe, oubli de ./ devant le nom de l’AppImage, ou utilisation d’une commande d’une autre distribution (ex. apt sur Fedora).',
        solutionSteps: [
          'Relisez l’orthographe exacte de la commande.',
          'Pour lancer un AppImage dans le dossier courant, commencez bien par ./ (./SecretArea*.AppImage).',
          'Vérifiez que vous utilisez le gestionnaire de votre distribution (apt, dnf, pacman ou zypper).',
        ],
        whenToStop:
          'Si même des commandes de base comme uname ou cat échouent, arrêtez et vérifiez votre environnement shell.',
      },
      {
        id: 'ts-missing-deps',
        title: 'Dépendances manquantes',
        categoryBadge: 'Paquets',
        meaning: 'Le paquet a besoin d’une bibliothèque système des dépôts officiels qui n’est pas encore installée.',
        whyItHappens:
          'L’index des paquets n’est pas à jour ou le .deb a été installé avec dpkg -i au lieu d’apt install.',
        solutionSteps: [
          'Utilisez toujours sudo apt install ./SecretArea*.deb plutôt que dpkg -i afin qu’apt résolve les dépendances.',
          'Si une installation précédente a laissé des dépendances cassées, réparez-les proprement :',
        ],
        safeCommand: 'sudo apt update && sudo apt --fix-broken install',
        whenToStop:
          'Si apt propose de supprimer des paquets essentiels du bureau, tapez N pour annuler et demandez de l’aide.',
      },
      {
        id: 'ts-install-failed',
        title: 'Échec de l’installation du paquet',
        categoryBadge: 'Installation .deb',
        meaning: 'Le gestionnaire de paquets s’est arrêté avant la fin de l’installation.',
        whyItHappens:
          'Téléchargement incomplet, mauvais dossier courant dans le Terminal, ou autre gestionnaire de mises à jour ouvert en parallèle.',
        solutionSteps: [
          'Vérifiez votre dossier et la présence du fichier avec pwd et ls SecretArea*.deb.',
          'Fermez le centre logiciel graphique ou Synaptic avant de relancer apt dans le Terminal.',
          'En cas de fichier corrompu, supprimez le fichier partiel et retéléchargez-le à l’étape 4.',
        ],
        whenToStop:
          'Si l’erreur mentionne un disque plein ou un verrou dpkg persistant après redémarrage, demandez assistance.',
      },
      {
        id: 'ts-wrong-arch',
        title: 'Mauvaise architecture CPU',
        categoryBadge: 'Architecture',
        meaning: 'Le paquet téléchargé ne correspond pas au type de processeur de votre système.',
        whyItHappens:
          'Les paquets officiels Linux sont compilés uniquement pour x86_64 (amd64). Ils ne fonctionnent pas sur aarch64 (ARM64) ou armv7l (ARM32).',
        solutionSteps: [
          'Exécutez uname -m dans le Terminal.',
          'Si le résultat est x86_64, vérifiez que vous avez bien téléchargé SecretArea-linux-amd64.deb ou SecretArea-linux-x86_64.AppImage.',
          'Si le résultat est aarch64 ou armv7l, supprimez le fichier x86_64 : aucune version ARM Linux officielle n’est disponible.',
        ],
        safeCommand: 'uname -m',
        whenToStop:
          'N’utilisez jamais d’options de forçage comme --force-architecture ; un binaire x86_64 ne peut pas tourner nativement sur ARM.',
      },
      {
        id: 'ts-not-in-apps',
        title: 'L’application n’apparaît pas dans Applications',
        categoryBadge: 'Menu',
        meaning: 'SecretArea est introuvable lorsque vous cherchez dans votre lanceur d’applications.',
        whyItHappens:
          'Un AppImage est portable et ne s’ajoute pas automatiquement au menu (contrairement au .deb), ou le cache du menu ne s’est pas encore rafraîchi.',
        solutionSteps: [
          'Si vous utilisez l’AppImage, lancez-le directement par double-clic ou via ./SecretArea*.AppImage.',
          'Si vous avez installé le .deb, fermez puis rouvrez votre session, ou vérifiez sa présence avec which secretarea.',
        ],
        whenToStop:
          'Si le .deb s’est installé sans erreur mais reste introuvable, partagez le journal d’installation sur Discord.',
      },
      {
        id: 'ts-blank-window',
        title: 'L’application s’ouvre sur une fenêtre blanche ou noire',
        categoryBadge: 'Affichage / GPU',
        meaning: 'La fenêtre de SecretArea démarre mais reste vide ou noire.',
        whyItHappens:
          'Certains pilotes graphiques Linux ou compositeurs Wayland/X11 entrent en conflit avec l’accélération matérielle GPU d’Electron.',
        solutionSteps: [
          'Vérifiez que votre système et vos pilotes graphiques officiels sont à jour.',
          'Essayez de lancer l’application depuis le Terminal en désactivant l’accélération GPU :',
        ],
        safeCommand: './SecretArea*.AppImage --disable-gpu',
        whenToStop:
          'Si la fenêtre reste noire même avec --disable-gpu, copiez la sortie du Terminal et contactez le support.',
      },
      {
        id: 'ts-sudo-password',
        title: 'Le Terminal demande un mot de passe',
        categoryBadge: 'Aide débutant',
        meaning: 'Le message [sudo] password for ... apparaît et rien ne s’affiche quand vous tapez.',
        whyItHappens:
          'Linux masque totalement la saisie du mot de passe (aucune étoile ni point) pour des raisons de sécurité.',
        solutionSteps: [
          'Tapez votre mot de passe de session Linux normalement et appuyez sur Entrée.',
          'Vérifiez que la touche Verr. Maj (Caps Lock) est désactivée.',
          'Utilisez sudo uniquement pour installer le .deb ou mettre à jour le système — jamais pour lancer l’AppImage.',
        ],
        whenToStop:
          'Si vous avez oublié votre mot de passe ou si votre compte n’est pas dans sudoers, contactez le propriétaire du PC.',
      },
      {
        id: 'ts-yn-confirm',
        title: 'Le Terminal demande une confirmation Y/n',
        categoryBadge: 'Aide débutant',
        meaning: 'Le gestionnaire de paquets s’arrête sur Do you want to continue? [Y/n].',
        whyItHappens:
          'Il vous demande de relire et d’approuver les paquets qui vont être installés ou mis à jour.',
        solutionSteps: [
          'Lisez la liste des paquets affichée juste au-dessus.',
          'Si elle correspond bien à SecretArea et aux bibliothèques attendues, tapez Y puis Entrée.',
          'Si la liste semble suspecte ou veut supprimer des paquets importants, tapez N puis Entrée pour annuler sans risque.',
        ],
        whenToStop:
          'Ne validez jamais aveuglément une action qui propose de supprimer des paquets essentiels du bureau.',
      },
    ],
  },
};
