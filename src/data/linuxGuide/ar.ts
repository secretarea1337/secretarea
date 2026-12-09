import type { LinuxGuideLocaleContent } from '../linuxGuideTypes';

export const LINUX_GUIDE_AR: LinuxGuideLocaleContent = {
  header: {
    badge: 'مركز تثبيت لينكس · x86_64 (64-بت)',
    title: 'تثبيت SecretArea على لينكس',
    subtitle: 'من تجهيز النظام إلى التثبيت والتشغيل — كل ما تحتاجه، خطوة بخطوة.',
    detectedArchHint:
      'الإصدارات الرسمية لنظام لينكس توفر حالياً حزم 64-بت x86_64 موثقة بصيغتي .deb و .AppImage.',
  },
  progress: {
    label: 'تقدم التثبيت',
    stageWord: 'المرحلة',
    completedCountLabel: 'مراحل مكتملة',
    markDone: 'تحديد كمكتمل',
    markedDone: 'مكتملة',
    prevStage: 'المرحلة السابقة',
    nextStage: 'المرحلة التالية',
    stages: [
      { id: 'linux-stage-1', shortTitle: 'تحديد النظام' },
      { id: 'linux-stage-2', shortTitle: 'معمارية المعالج' },
      { id: 'linux-stage-3', shortTitle: 'تجهيز النظام' },
      { id: 'linux-stage-4', shortTitle: 'اختيار التحميل' },
      { id: 'linux-stage-5', shortTitle: 'تثبيت التطبيق' },
      { id: 'linux-stage-6', shortTitle: 'تشغيل التطبيق' },
      { id: 'linux-stage-7', shortTitle: 'حل المشاكل' },
    ],
  },
  ui: {
    copy: 'نسخ',
    copied: 'تم النسخ!',
    terminalLabel: 'الطرفية (Terminal)',
    exampleOutputLabel: 'مثال لرسالة الطرفية',
    supportedBadge: 'إصدار رسمي متوفر',
    unsupportedBadge: 'غير مدعوم حالياً',
    recommendedBadge: 'موصى به للمبتدئين',
    optionalBadge: 'اختياري · غير إلزامي',
    requiredLabel: 'موصى به',
    optionalLabel: 'اختياري',
    architectureLabel: 'المعمارية',
  },
  stage1: {
    title: 'تحديد توزيعة لينكس الخاصة بك',
    intro:
      'يتوفر لينكس بعدة توزيعات (مثل Ubuntu أو Fedora أو Arch). معرفة توزيعتك تستغرق أقل من 15 ثانية وتضمن لك اتباع التعليمات الصحيحة تماماً.',
    shortcutCard: {
      title: 'كيفية فتح الطرفية (Terminal)',
      description:
        'الطرفية هي نافذة نصية تلصق فيها أوامر قصيرة. اضغط على اختصار لوحة المفاتيح التالي معاً في نفس الوقت:',
      keys: ['Ctrl', 'Alt', 'T'],
      fallbackTip:
        'إذا لم تفتح النافذة (مثلاً في بعض إعدادات Fedora أو KDE)، افتح قائمة التطبيقات واكتب Terminal أو Konsole ثم اضغط عليه.',
    },
    osReleaseCmd: {
      id: 'os-release',
      label: 'معرفة توزيعة لينكس وإصدارها',
      command: 'cat /etc/os-release',
      explanation:
        'يقرأ هذا الأمر ملف معلومات النظام بأمان ويعرض اسم التوزيعة وإصدارها (انظر إلى سطري NAME و VERSION_ID). لا يغيّر هذا الأمر أي شيء في جهازك.',
    },
    osReleaseExamplesTitle: 'أمثلة شائعة قد تظهر لك:',
    osReleaseExamples: [
      { distro: 'Ubuntu', family: 'مبنية على ديبيان (.deb)', sampleLine: 'NAME="Ubuntu" · VERSION_ID="24.04"' },
      { distro: 'Debian', family: 'مبنية على ديبيان (.deb)', sampleLine: 'NAME="Debian GNU/Linux"' },
      { distro: 'Linux Mint', family: 'مبنية على ديبيان (.deb)', sampleLine: 'NAME="Linux Mint"' },
      { distro: 'Fedora', family: 'تعتمد RPM (AppImage)', sampleLine: 'NAME="Fedora Linux"' },
      { distro: 'Arch Linux', family: 'مبنية على Arch (AppImage)', sampleLine: 'NAME="Arch Linux"' },
      { distro: 'openSUSE', family: 'تعتمد SUSE (AppImage)', sampleLine: 'NAME="openSUSE Tumbleweed"' },
      {
        distro: 'توزيعات أخرى',
        family: 'Pop!_OS و Zorin OS و Manjaro وغيرها',
        sampleLine: 'انظر إلى سطر ID_LIKE= لمعرفة ما إذا كانت مبنية على ubuntu أو debian',
      },
    ],
    kernelCmd: {
      id: 'uname-r',
      label: 'عرض إصدار نواة لينكس (Kernel) الحالية',
      command: 'uname -r',
      explanation:
        'يعرض رقم إصدار نواة لينكس النشطة حالياً (مثل 6.8.0-45-generic). يفيدك ذلك في التشخيص أو التحقق من توافق التعريفات.',
    },
  },
  stage2: {
    title: 'التحقق من معمارية المعالج (CPU Architecture)',
    intro:
      'قبل تنزيل أي ملف، تحقق من معمارية نظام التشغيل لديك حتى لا تحمّل نسخة غير متوافقة.',
    unameCmd: {
      id: 'uname-m',
      label: 'فحص معمارية النظام',
      command: 'uname -m',
      explanation:
        'يطبع رمزاً قصيراً يحدد معمارية نظام التشغيل لينكس المثبت حالياً على جهازك.',
    },
    osArchImportantNoteTitle: 'لماذا تعتمد الحزمة على معمارية نظام التشغيل',
    osArchImportantNoteBody:
      'معمارية نظام التشغيل المثبت (التي يطبعها الأمر uname -m) هي التي تحدد الحزمة الصالحة للتشغيل، وليس مواصفات المعالج وحدها. على سبيل المثال، تثبيت نظام 32-بت على معالج 64-بت لا يزال يتطلب برامج 32-بت ولا يشغّل برامج 64-بت.',
    interactivePickerLabel: 'اختر النتيجة التي ظهرت لك من الأمر uname -m للتحقق من التوافق:',
    tableHeaders: {
      output: 'مخرجات الطرفية',
      architecture: 'المعمارية',
      choice: 'خيار التحميل',
      status: 'الحالة',
    },
    rows: [
      {
        arch: 'x86_64',
        output: 'x86_64',
        architectureName: 'Linux x64 / AMD64',
        downloadChoice: 'حزمة x64 الرسمية (.deb أو .AppImage)',
        supported: true,
        statusLabel: 'مدعوم',
        explanation:
          'يعمل نظامك بمعمارية 64-بت القياسية للحواسيب (x86_64 / amd64). كلا الإصدارين الرسميين من SecretArea للينكس (.deb و .AppImage) مبنيان لهذه المعمارية.',
      },
      {
        arch: 'aarch64',
        output: 'aarch64',
        architectureName: 'Linux ARM64',
        downloadChoice: 'لا يتوفر حالياً إصدار رسمي لمعمارية Linux ARM64',
        supported: false,
        statusLabel: 'غير مدعوم حالياً',
        explanation:
          'إصدارات SecretArea الرسمية لنظام لينكس تستهدف حالياً معمارية x86_64 (معالجات Intel/AMD 64-بت) فقط. لا تقم بتنزيل حزم x86_64 على أجهزة ARM64 لأنها لن تعمل.',
      },
      {
        arch: 'armv7l',
        output: 'armv7l',
        architectureName: 'Linux ARM 32-bit',
        downloadChoice: 'لا يتوفر إصدار رسمي لمعمارية Linux ARM32',
        supported: false,
        statusLabel: 'غير مدعوم حالياً',
        explanation:
          'لا يوفر تطبيق SecretArea Desktop إصداراً لمعمارية ARM 32-بت (armv7l). لا تحاول أبداً تشغيل حزم x64 أو ARM64 على نظام ARM32.',
      },
    ],
  },
  stage3: {
    title: 'تجهيز نظام لينكس',
    intro:
      'تحديث النظام قبل تثبيت تطبيقات سطح المكتب يساعد في تجنب مشاكل المكتبات الناقصة. اختر توزيعتك أدناه ونفّذ الأوامر الخاصة بنظامك فقط.',
    safetyBannerTitle: 'مهم: لا تخلط بين مديري الحزم',
    safetyBannerBody:
      'لكل عائلة لينكس مدير حزم رسمي خاص بها (apt لأوبونتو وديبيان، dnf لفيدورا، pacman لآرش، zypper لأوبن سوزي). استخدم التبويب المطابق لنتيجتك في المرحلة 1 فقط، ولا تثبّت أدوات المطورين الاختيارية إلا عند حاجتك إليها.',
    distroPickerLabel: 'اختر توزيعة لينكس الخاصة بك:',
    distros: {
      ubuntu: {
        key: 'ubuntu',
        name: 'Ubuntu / Debian / Linux Mint',
        examples: 'ينطبق أيضاً على Pop!_OS و Zorin OS و elementary OS و MX Linux',
        packageManager: 'apt',
        summary: 'تحديث قوائم الحزم وتثبيت التحديثات المتوفرة باستخدام apt.',
        updateCommand: {
          id: 'prep-ubuntu-update',
          label: '1. تحديث قوائم الحزم وترقية النظام (موصى به)',
          command: 'sudo apt update && sudo apt upgrade -y',
          explanation:
            'يقوم apt update بتحديث معلومات الحزم المتوفرة، بينما يقوم apt upgrade بتثبيت التحديثات المتاحة للنظام.',
        },
        basicToolsCommand: {
          id: 'prep-ubuntu-tools',
          label: '2. تثبيت أدوات سطر الأوامر الشائعة (اختياري)',
          command: 'sudo apt install -y curl wget git',
          optionalBadge: 'اختياري',
          explanation:
            'تُعد curl و wget و git أدوات مساعدة شائعة في كثير من مهام لينكس. يمكنك تخطي هذه الخطوة إذا كنت ستحمّل ملف .deb أو .AppImage من المتصفح مباشرة.',
        },
        optionalToolsCommand: {
          id: 'prep-ubuntu-build',
          label: '3. أدوات البناء وتطوير النواة (اختيارية — غير مطلوبة لتشغيل SecretArea)',
          command: 'sudo apt install -y build-essential dkms linux-headers-$(uname -r)',
          optionalBadge: 'أدوات تطوير · غير إلزامية',
          explanation:
            'إن build-essential و dkms و linux-headers هي أدوات برمجة وبناء وحدات النواة، وليست مطلوبة إطلاقاً لتثبيت أو تشغيل SecretArea Desktop.',
        },
        notes: [
          'اقرأ دائماً قائمة التغييرات التي يعرضها apt قبل التأكيد.',
          'لا تثبّت build-essential أو ترويسات النواة ما لم يطلبها برنامج آخر بشكل صريح.',
        ],
      },
      fedora: {
        key: 'fedora',
        name: 'Fedora',
        examples: 'Fedora Workstation و KDE Plasma Spin و Nobara',
        packageManager: 'dnf',
        summary: 'حافظ على تحديث مكتبات نظام Fedora باستخدام مدير الحزم الرسمي DNF.',
        updateCommand: {
          id: 'prep-fedora-update',
          label: '1. تحديث البيانات الوصفية وترقية الحزم (موصى به)',
          command: 'sudo dnf upgrade --refresh',
          explanation:
            'يفحص DNF مستودعات Fedora الرسمية ويطلب موافقتك قبل تطبيق التحديثات.',
        },
        basicToolsCommand: {
          id: 'prep-fedora-tools',
          label: '2. تثبيت الأدوات الأساسية الشائعة (اختياري)',
          command: 'sudo dnf install -y curl wget git',
          optionalBadge: 'اختياري',
          explanation:
            'يثبّت curl و wget و git من مستودعات Fedora الرسمية.',
        },
        notes: [
          'تعتمد Fedora حزم .rpm؛ لتشغيل SecretArea Desktop استخدم ملف .AppImage الرسمي في المرحلة 4 (لا تحاول تثبيت حزمة .deb على Fedora).',
        ],
      },
      arch: {
        key: 'arch',
        name: 'Arch Linux / Manjaro',
        examples: 'Arch Linux و EndeavourOS و Manjaro و Garuda',
        packageManager: 'pacman',
        summary: 'قم بمزامنة وترقية النظام بالكامل عبر Pacman.',
        updateCommand: {
          id: 'prep-arch-update',
          label: '1. مزامنة وتحديث النظام بالكامل (موصى به)',
          command: 'sudo pacman -Syu',
          explanation:
            'يحدّث Pacman قواعد البيانات ويرقّي جميع الحزم المثبتة معاً بأمان (تجنب التحديث الجزئي على توزيعات Arch).',
        },
        basicToolsCommand: {
          id: 'prep-arch-tools',
          label: '2. تثبيت الأدوات الشائعة (اختياري)',
          command: 'sudo pacman -S --needed curl wget git',
          optionalBadge: 'اختياري',
          explanation:
            'يثبّت curl و wget و git فقط إذا لم تكن مثبتة مسبقاً (--needed).',
        },
        notes: [
          'على التوزيعات المبنية على Arch، استخدم ملف .AppImage الرسمي في المرحلة 4.',
        ],
      },
      opensuse: {
        key: 'opensuse',
        name: 'openSUSE',
        examples: 'openSUSE Leap و openSUSE Tumbleweed',
        packageManager: 'zypper',
        summary: 'حدّث المستودعات والحزم باستخدام Zypper.',
        updateCommand: {
          id: 'prep-suse-update',
          label: '1. تحديث المستودعات وترقية الحزم (openSUSE Leap)',
          command: 'sudo zypper refresh && sudo zypper update',
          explanation:
            'يحدّث بيانات المستودعات ويثبت التحديثات الرسمية. ملاحظة: لمستخدمي Tumbleweed المتدحرجة يُستخدم الأمر sudo zypper dup بدلاً من zypper update.',
        },
        basicToolsCommand: {
          id: 'prep-suse-tools',
          label: '2. تثبيت الأدوات الشائعة (اختياري)',
          command: 'sudo zypper install curl wget git',
          optionalBadge: 'اختياري',
          explanation:
            'يثبّت curl و wget و git باستخدام مدير الحزم الرسمي Zypper.',
        },
        notes: [
          'يجب على مستخدمي openSUSE تنزيل نسخة .AppImage المحمولة في المرحلة 4.',
        ],
      },
      other: {
        key: 'other',
        name: 'توزيعات لينكس الأخرى',
        examples: 'Alpine و Void و Solus و Gentoo و NixOS وغيرها',
        packageManager: 'مدير الحزم الرسمي للتوزيعة',
        summary: 'استخدم مدير الحزم الرسمي ووثائق التوزيعة الخاصة بك.',
        notes: [
          'لا تنسخ أوامر apt أو dnf أو pacman أو zypper في توزيعة لا تستخدم ذلك المدير.',
          'تأكد من تحديث نظامك عبر أداته الرسمية وتحقق من وجود مكتبة glibc القياسية ومعمارية x86_64 قبل تشغيل AppImage.',
        ],
        warningNote:
          'بعض التوزيعات المتخصصة التي لا تعتمد glibc القياسية (مثل Alpine Linux المعتمدة على musl) قد لا تشغّل ملفات Electron AppImage مباشرة دون طبقات توافق إضافية.',
      },
    },
    terminalNoticesTitle: 'دليل المبتدئين لرسائل وأسئلة الطرفية الشائعة',
    terminalNoticesSubtitle:
      'إذا كانت هذه أول مرة تستخدم فيها الطرفية، اقرأ هذه التوضيحات البسيطة حتى لا تتفاجأ بأي رسالة.',
    terminalNotices: [
      {
        id: 'notice-yn',
        promptSnippet: 'Do you want to continue? [Y/n]',
        title: 'سؤال التأكيد ([Y/n] أو [y/N])',
        bullets: [
          'اكتب Y ثم اضغط Enter للمتابعة، أو اكتب N ثم Enter للإلغاء.',
          'الحرف الكبير يشير إلى الخيار الافتراضي (في [Y/n] الضغط على Enter مباشرة يوافق على نعم).',
          'اقرأ دائماً الرسالة التي تسبق السؤال قبل الموافقة — لا تضغط Y تلقائياً مع أوامر غير مألوفة.',
        ],
      },
      {
        id: 'notice-sudo',
        promptSnippet: '[sudo] password for username:',
        title: 'طلب كلمة المرور المخفية',
        bullets: [
          'أدخل كلمة مرور حسابك العادية في لينكس ثم اضغط Enter.',
          'لن تُظهر الطرفية أي أحرف أو نقاط أو نجوم أثناء الكتابة لحمايتك، وهذا سلوك طبيعي تماماً في لينكس.',
          'تأكد من إطفاء زر Caps Lock إذا رُفضت كلمة المرور.',
        ],
      },
      {
        id: 'notice-perm',
        promptSnippet: 'Permission denied',
        title: 'Permission denied (تم رفض الإذن)',
        bullets: [
          'حاولت تعديل مسار نظام محمي أو تشغيل ملف لا يملك صلاحية التنفيذ بعد.',
          'لملف AppImage نفّذ chmod +x أولاً، ولتثبيت حزم النظام مثل apt install أضف sudo في البداية.',
        ],
      },
      {
        id: 'notice-notfound',
        promptSnippet: 'Command not found',
        title: 'Command not found (الأمر غير موجود)',
        bullets: [
          'قد يوجد خطأ إملائي في الأمر، أو البرنامج غير مثبت، أو أنك تستخدم أمر توزيعة أخرى (مثل apt على Fedora).',
          'تحقق من كتابة الأمر بدقة وتأكد من اختيار تبويب توزيعتك الصحيحة.',
        ],
      },
      {
        id: 'notice-locate',
        promptSnippet: 'Unable to locate package',
        title: 'Unable to locate package (تعذر العثور على الحزمة)',
        bullets: [
          'قد تكون قائمة الحزم المحلية قديمة (شغّل sudo apt update أولاً) أو يختلف اسم الحزمة.',
          'عند تثبيت ملف .deb محلي باستخدام apt، لا تنسَ كتابة ./ في البداية (مثل: sudo apt install ./SecretArea*.deb).',
        ],
      },
      {
        id: 'notice-ssh',
        promptSnippet: 'Are you sure you want to continue connecting (yes/no/[fingerprint])?',
        title: 'تأكيد اتصال SSH',
        bullets: [
          'تظهر هذه الرسالة عند الاتصال عبر SSH بخادم بعيد لأول مرة.',
          'اكتب yes فقط إذا كنت تعرف الخادم وتثق به وتحققت من بصمته (fingerprint). لا تقبل أي بصمة مجهولة دون تحقق.',
        ],
        isSshWarning: true,
      },
    ],
  },
  stage4: {
    title: 'اختيار ملف التحميل الصحيح لـ SecretArea',
    intro:
      'تشير جميع أزرار التحميل أدناه مباشرة إلى أحدث إصدار رسمي على GitHub Releases الخاص بـ SecretArea — دون تثبيت أرقام إصدارات يدوياً.',
    beginnerRecommendationTitle: 'أي ملف يُنصح به للمبتدئين؟',
    beginnerRecommendationBody:
      'إذا كنت تستخدم Ubuntu أو Debian أو Linux Mint أو Pop!_OS أو Zorin OS على جهاز 64-بت x86_64، فاختر حزمة .deb لأنها تثبّت التطبيق وتضيفه تلقائياً إلى قائمة البرامج. وإذا كنت تستخدم Fedora أو Arch أو openSUSE أو تفضل ملفاً محمولاً واحداً، فاختر .AppImage.',
    unsupportedTitle: 'لا يتوفر إصدار رسمي متوافق لنظام لينكس لهذه المعمارية',
    unsupportedBody:
      'بناءً على اختيارك في المرحلة 2، يستخدم جهازك معمارية لا يتوفر لها حالياً إصدار رسمي من SecretArea لنظام لينكس.',
    unsupportedDetails: [
      'الملفات الرسمية المنشورة حالياً على GitHub Releases تدعم فقط معمارية x86_64 / amd64 (حواسيب 64-بت) بصيغتي .deb و .AppImage.',
      'تنزيل حزمة x86_64 على معمارية ARM64 (aarch64) أو ARM 32-بت (armv7l) سيفشل بسبب اختلاف المعمارية.',
      'تابع صفحة الإصدارات الرسمية أو تواصل معنا على ديسكورد لمعرفة أي دعم مستقبلي لمعماريات إضافية.',
    ],
    switchToX64Btn: 'العودة إلى ملفات x86_64',
    debCard: {
      title: 'حزمة DEB (مثبت نظام)',
      badge: 'عائلة Debian / Ubuntu',
      archBadge: 'x86_64 / amd64 · 64-بت',
      compatibility: 'Ubuntu و Debian و Linux Mint و Pop!_OS و Zorin OS',
      description:
        'حزمة ديبيان رسمية تثبّت SecretArea في النظام وتضيف أيقونة تشغيل تلقائياً في قائمة التطبيقات.',
      fileName: 'SecretArea-linux-amd64.deb',
      downloadBtn: 'تحميل أحدث .deb',
      recommendedTag: 'الأفضل لـ Ubuntu / Debian',
    },
    appImageCard: {
      title: 'ملف AppImage (محمول)',
      badge: 'لينكس x86_64 عام',
      archBadge: 'x86_64 / x64 · 64-بت',
      compatibility: 'Fedora و Arch و openSUSE و Ubuntu وبقية توزيعات x86_64',
      description:
        'ملف تنفيذي محمول يعمل مباشرة دون تعديل حزم النظام. مثالي خارج توزيعات ديبيان.',
      fileName: 'SecretArea-linux-x86_64.AppImage',
      downloadBtn: 'تحميل أحدث .AppImage',
    },
    releaseSourceNote:
      'جميع الروابط تتجه تلقائياً إلى أحدث إصدار رسمي على github.com/secretarea1337/secretarea-desktop.',
  },
  stage5: {
    title: 'تثبيت SecretArea',
    intro:
      'اختر طريقة التثبيت المطابقة للملف الذي قمت بتنزيله في المرحلة 4 واتبع الخطوات المرقمة بدقة.',
    debMethod: {
      tabLabel: 'الطريقة 1: حزمة .deb',
      title: 'التثبيت باستخدام حزمة .deb (Ubuntu / Debian / Mint)',
      subtitle: 'اتبع هذه الخطوات الخمس البسيطة للتثبيت النظيف عبر apt.',
      steps: [
        {
          title: 'تنزيل حزمة .deb',
          description:
            'اضغط على «تحميل أحدث .deb» في المرحلة 4 ليتم حفظ SecretArea-linux-amd64.deb في مجلد التنزيلات.',
        },
        {
          title: 'فتح الطرفية (Terminal)',
          description:
            'اضغط على Ctrl + Alt + T في لوحة المفاتيح (أو افتح Terminal من قائمة التطبيقات).',
        },
        {
          title: 'الانتقال إلى مجلد التنزيلات',
          description: 'انتقل إلى المجلد الذي حفظ فيه المتصفح الملف:',
          command: 'cd ~/Downloads',
          tip: 'إذا كان اسم مجلد التنزيلات في نظامك بالعربية (التنزيلات) بدلاً من Downloads، عدّل المسار وفقاً لاسم المجلد الفعلي.',
        },
        {
          title: 'تثبيت SecretArea عبر apt',
          description:
            'نفّذ الأمر التالي؛ وجود ./ يخبر apt بتثبيت الملف المحلي وحل الاعتماديات المطلوبة تلقائياً:',
          command: 'sudo apt install ./SecretArea*.deb',
          promptExample: '[sudo] password for username:\nDo you want to continue? [Y/n]',
          promptGuidance:
            'أدخل كلمة مرور لينكس أولاً (ستكون مخفية أثناء الكتابة) واضغط Enter. عندما يعرض apt حزمة SecretArea والاعتماديات القياسية ويسأل [Y/n]، تأكد من وجود SecretArea ثم اكتب Y واضغط Enter.',
        },
        {
          title: 'إكمال التثبيت والبحث في التطبيقات',
          description:
            'بعد انتهاء الأمر دون أخطاء، افتح قائمة التطبيقات (Applications) وابحث عن SecretArea.',
        },
      ],
      warningTitle: 'نصيحة أمان لتثبيت .deb',
      warningBody:
        'لا تفك ضغط ملف .deb يدوياً ولا تنقل الملفات إلى مجلدات النظام بيدك. دع apt أو مثبت البرامج الرسمي يتولى التثبيت بأمان.',
    },
    appImageMethod: {
      tabLabel: 'الطريقة 2: .AppImage',
      title: 'التشغيل باستخدام ملف .AppImage المحمول',
      subtitle: 'ملف AppImage لا يحتاج تثبيت حزم تقليدي؛ يكفي منحه صلاحية التشغيل ثم فتحه.',
      steps: [
        {
          title: 'تنزيل ملف .AppImage',
          description:
            'اضغط على «تحميل أحدث .AppImage» في المرحلة 4 لحفظ SecretArea-linux-x86_64.AppImage في مجلد التنزيلات.',
        },
        {
          title: 'فتح الطرفية (Terminal)',
          description: 'اضغط Ctrl + Alt + T (أو افتح Terminal / Konsole من قائمة التطبيقات).',
        },
        {
          title: 'الانتقال إلى مجلد التنزيلات',
          description: 'انتقل إلى المجلد الذي يحتوي على ملف AppImage:',
          command: 'cd ~/Downloads',
        },
        {
          title: 'منح صلاحية التنفيذ',
          description:
            'يمنع لينكس تشغيل الملفات المحمّلة حديثاً كبرامج افتراضياً لحمايتك. هذا الأمر يفعّل صلاحية التشغيل:',
          command: 'chmod +x SecretArea*.AppImage',
          tip: 'بدون طرفية: اضغط بزر الفأرة الأيمن على الملف -> الخصائص (Properties) -> الأذونات (Permissions) -> فعّل «السماح بتشغيل الملف كبرنامج».',
        },
        {
          title: 'تشغيل SecretArea',
          description:
            'شغّل الملف مباشرة من الطرفية (أو بالضغط المزدوج عليه في مدير الملفات):',
          command: './SecretArea*.AppImage',
        },
      ],
      fuseTitle: 'ملاحظة حول توافق FUSE',
      fuseBody:
        'لا يتطلب AppImage تثبيت حزم تقليدي، إلا أن بعض التوزيعات (بحسب إصدارها وإعداداتها) قد تحتاج إلى حزمة توافق FUSE 2 لتشغيل ملفات AppImage. راجع التوثيق الرسمي لتوزيعتك قبل تثبيت أي حزم FUSE.',
      guiPermissionTip:
        'نصيحة: انقل ملف SecretArea-linux-x86_64.AppImage إلى مجلد ثابت مثل ~/Applications حتى لا تحذفه بالخطأ عند تنظيف التنزيلات.',
    },
  },
  stage6: {
    title: 'تشغيل SecretArea',
    intro: 'تم التثبيت بنجاح! إليك كيفية فتح SecretArea Desktop في أي وقت.',
    debLaunch: {
      title: 'إذا ثبّتَ حزمة .deb',
      description: 'تم تسجيل SecretArea في قائمة التطبيقات مثل أي برنامج أصلي.',
      steps: [
        'افتح قائمة التطبيقات (أو اضغط مفتاح Super / Windows).',
        'اكتب SecretArea في خانة البحث.',
        'اضغط على أيقونة SecretArea لبدء التطبيق.',
      ],
    },
    appImageLaunch: {
      title: 'إذا كنت تستخدم ملف .AppImage',
      description: 'شغّل الملف التنفيذي مباشرة من المجلد المحفوظ فيه.',
      steps: [
        'اضغط ضغطاً مزدوجاً على SecretArea-linux-x86_64.AppImage في مدير الملفات (بعد تنفيذ chmod +x في المرحلة 5).',
        'أو افتح الطرفية داخل مجلد الملف ونفّذ:',
      ],
      command: './SecretArea*.AppImage',
    },
    verifyTipTitle: 'قائمة التحقق عند أول تشغيل',
    verifyTipBody:
      'امنح التطبيق بضع ثوانٍ في المرة الأولى للتهيئة. للحصول على التحديثات مستقبلاً، عد دائماً إلى هذه الصفحة الرسمية أو إلى GitHub Releases الرسمي.',
  },
  stage7: {
    title: 'حل المشاكل والأسئلة الشائعة',
    intro:
      'هل واجهت رسالة خطأ؟ اضغط على أي بند أدناه لمعرفة معناه وسببه والحل الآمن المناسب.',
    labels: {
      meaning: 'ما الذي يعنيه هذا',
      whyItHappens: 'لماذا يحدث',
      solution: 'الحل الآمن',
      whenToStop: 'متى تتوقف وتطلب الدعم',
    },
    items: [
      {
        id: 'ts-appimage-wont-open',
        title: 'ملف AppImage لا يفتح',
        categoryBadge: 'AppImage',
        meaning: 'لا يحدث شيء عند الضغط المزدوج على ملف .AppImage أو يغلق فوراً في الطرفية.',
        whyItHappens:
          'الملف لم يحصل على صلاحية التشغيل بعد، أو ينقص النظام طبقة توافق FUSE، أو المعمارية ليست x86_64.',
        solutionSteps: [
          'تحقق أولاً من معمارية النظام باستخدام uname -m للتأكد أنها x86_64.',
          'شغّل ./SecretArea*.AppImage داخل الطرفية لقراءة رسالة الخطأ الدقيقة.',
          'إذا ظهر Permission denied نفّذ chmod +x SecretArea*.AppImage أولاً.',
          'إذا ذكرت الطرفية صراحة نقص FUSE / libfuse.so.2، ثبّت حزمة FUSE 2 الرسمية الموصى بها في وثائق توزيعتك.',
        ],
        safeCommand: 'chmod +x SecretArea*.AppImage && ./SecretArea*.AppImage',
        whenToStop:
          'توقف وشارك مخرجات الطرفية الدقيقة على قناة ديسكورد إذا ظهر نقص في مكتبة نظام غير معروفة.',
      },
      {
        id: 'ts-permission-denied',
        title: 'Permission denied (تم رفض الإذن)',
        categoryBadge: 'الأذونات',
        meaning: 'منع لينكس حسابك من تشغيل ملف أو الكتابة في مجلد نظام محمي.',
        whyItHappens:
          'الملف المحمّل لا يملك إذن التنفيذ افتراضياً، أو نفذت أمر تثبيت مثل apt install بدون sudo.',
        solutionSteps: [
          'لملف AppImage، امنحه إذن التشغيل عبر chmod +x SecretArea*.AppImage.',
          'لتثبيت حزمة .deb على Ubuntu/Debian، أضف sudo قبل apt install.',
          'لا تنفّذ أبداً chmod 777 على مجلدات النظام.',
        ],
        whenToStop:
          'إذا كان حسابك لا يملك صلاحية sudo (مثل أجهزة العمل أو المدرسة)، راجع مسؤول النظام.',
      },
      {
        id: 'ts-command-not-found',
        title: 'Command not found (الأمر غير موجود)',
        categoryBadge: 'الطرفية',
        meaning: 'لم تعثر الصدفة (Shell) على اسم البرنامج الذي كتبته.',
        whyItHappens:
          'خطأ إملائي بسيط، أو نسيان كتابة ./ قبل ملف AppImage، أو استخدام أمر توزيعة أخرى (مثل apt على Fedora).',
        solutionSteps: [
          'تحقق من كتابة الأمر حرفاً بحرف.',
          'لتشغيل AppImage في المجلد الحالي، ابدأ بـ ./ (./SecretArea*.AppImage).',
          'تأكد من استخدام مدير الحزم الخاص بتوزيعتك (apt أو dnf أو pacman أو zypper).',
        ],
        whenToStop:
          'إذا فشلت حتى الأوامر الأساسية مثل uname أو cat، توقف وافحص بيئة الطرفية أو اطلب المساعدة.',
      },
      {
        id: 'ts-missing-deps',
        title: 'اعتماديات ناقصة (Missing dependencies)',
        categoryBadge: 'الحزم',
        meaning: 'تتطلب الحزمة مكتبة من المستودعات الرسمية لتوزيعتك غير مثبتة بعد.',
        whyItHappens:
          'فهرس الحزم قديم أو تم استخدام dpkg -i بدلاً من apt install.',
        solutionSteps: [
          'على Ubuntu/Debian/Mint استخدم دائماً sudo apt install ./SecretArea*.deb بدلاً من dpkg -i ليحل apt الاعتماديات تلقائياً.',
          'إذا تركت محاولة سابقة اعتماديات معطلة، أصلحها بأمان:',
        ],
        safeCommand: 'sudo apt update && sudo apt --fix-broken install',
        whenToStop:
          'إذا طلب apt إزالة حزم أساسية لسطح المكتب، اضغط N للإلغاء واطلب الدعم.',
      },
      {
        id: 'ts-install-failed',
        title: 'فشل تثبيت الحزمة',
        categoryBadge: 'تثبيت .deb',
        meaning: 'توقف مدير الحزم قبل إتمام التثبيت.',
        whyItHappens:
          'ملف .deb غير مكتمل أو تالف، أو تنفيذ الأمر من مجلد خاطئ، أو تشغيل برنامج تحديث آخر في الخلفية.',
        solutionSteps: [
          'تأكد أنك داخل مجلد التنزيلات وأن الملف موجود عبر pwd و ls SecretArea*.deb.',
          'أغلق متجر البرامج الرسومي أو Synaptic قبل استخدام apt في الطرفية.',
          'إذا كان الملف تالفاً، احذفه وأعد التنزيل من المرحلة 4.',
        ],
        whenToStop:
          'إذا أشار الخطأ لامتلاء القرص أو استمر قفل dpkg بعد إعادة التشغيل، اطلب المساعدة.',
      },
      {
        id: 'ts-wrong-arch',
        title: 'معمارية المعالج غير متوافقة',
        categoryBadge: 'المعمارية',
        meaning: 'الحزمة المحمّلة مبنية لنوع معالج مختلف عن معمارية نظامك.',
        whyItHappens:
          'الحزم الرسمية لـ SecretArea على لينكس مبنية لمعمارية x86_64 (amd64) فقط، ولا تعمل على أجهزة aarch64 (ARM64) أو armv7l (ARM32).',
        solutionSteps: [
          'نفّذ الأمر uname -m في الطرفية.',
          'إذا طبع x86_64 فتأكد من تنزيل SecretArea-linux-amd64.deb أو SecretArea-linux-x86_64.AppImage.',
          'إذا طبع aarch64 أو armv7l فاحذف ملف x86_64 — لا يتوفر حالياً إصدار رسمي لمعالجات ARM على لينكس.',
        ],
        safeCommand: 'uname -m',
        whenToStop:
          'لا تجبر التثبيت بخيارات مثل --force-architecture؛ لا يمكن تشغيل ملفات x86_64 على معالجات ARM دون بناء مخصص.',
      },
      {
        id: 'ts-not-in-apps',
        title: 'التطبيق لا يظهر في قائمة التطبيقات',
        categoryBadge: 'القائمة',
        meaning: 'لا يظهر SecretArea عند البحث في قائمة التطبيقات.',
        whyItHappens:
          'ملفات AppImage محمولة ولا تضيف اختصارات للقائمة تلقائياً مثل .deb، أو أن ذاكرة القائمة لم تتحدث بعد.',
        solutionSteps: [
          'إذا كنت تستخدم AppImage فافتحه بالضغط المزدوج أو عبر ./SecretArea*.AppImage.',
          'إذا ثبتّ حزمة .deb، سجل الخروج ثم ادخل مجدداً، أو تحقق عبر which secretarea.',
        ],
        whenToStop:
          'إذا اكتمل تثبيت .deb بنجاح ولكن لم يظهر لا الاختصار ولا الأمر، شارك مخرجات التثبيت على ديسكورد.',
      },
      {
        id: 'ts-blank-window',
        title: 'يفتح التطبيق بنافذة فارغة أو سوداء',
        categoryBadge: 'العرض / GPU',
        meaning: 'يعمل SecretArea لكن نافذته تبقى بيضاء أو سوداء.',
        whyItHappens:
          'اختلافات في تعريفات كرت الشاشة أو Wayland/X11 مع تسريع GPU في Electron.',
        solutionSteps: [
          'تأكد من تحديث النظام وتعريفات الرسوميات من محدث التوزيعة الرسمي.',
          'جرّب تشغيل التطبيق من الطرفية مع تعطيل تسريع GPU:',
        ],
        safeCommand: './SecretArea*.AppImage --disable-gpu',
        whenToStop:
          'إذا بقيت النافذة سوداء حتى مع --disable-gpu، انسخ سجل الطرفية وتواصل مع الدعم دون تعطيل حماية النظام.',
      },
      {
        id: 'ts-sudo-password',
        title: 'تطلب الطرفية كلمة مرور',
        categoryBadge: 'تنبيه للمبتدئين',
        meaning: 'تظهر رسالة [sudo] password for ... ولا يظهر شيء أثناء الكتابة.',
        whyItHappens:
          'يخفي لينكس أحرف كلمة المرور بالكامل (دون نجوم أو نقاط) لحماية الخصوصية.',
        solutionSteps: [
          'اكتب كلمة مرور حسابك في لينكس بعناية ثم اضغط Enter.',
          'تأكد من إيقاف زر Caps Lock.',
          'يُستخدم sudo فقط لأوامر الحزم مثل sudo apt install — لا تشغّل ملف AppImage نفسه بصلاحيات sudo.',
        ],
        whenToStop:
          'إذا نسيت كلمة المرور أو ظهرت رسالة أن الحساب ليس في sudoers، راجع مالك الجهاز.',
      },
      {
        id: 'ts-yn-confirm',
        title: 'تطلب الطرفية تأكيد Y/n',
        categoryBadge: 'تنبيه للمبتدئين',
        meaning: 'يتوقف مدير الحزم ويسأل Do you want to continue? [Y/n].',
        whyItHappens:
          'يطلب منك مراجعة قائمة الحزم التي ستُثبت أو تُحدث قبل تعديل النظام.',
        solutionSteps: [
          'اقرأ قائمة الحزم المعروضة أعلى السؤال مباشرة.',
          'إذا كانت تتعلق بـ SecretArea والاعتماديات المتوقعة، اكتب Y واضغط Enter.',
          'إذا لاحظت إزالة حزم أساسية غير متوقعة، اكتب N واضغط Enter للإلغاء بأمان.',
        ],
        whenToStop:
          'لا توافق أبداً دون قراءة إذا اقترح الأمر حذف حزم أساسية لسطح المكتب.',
      },
    ],
  },
};
