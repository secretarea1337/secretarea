import type { LinuxGuideLocaleContent } from '../linuxGuideTypes';

export const LINUX_GUIDE_ES: LinuxGuideLocaleContent = {
  header: {
    badge: 'Centro de Instalación Linux · x86_64 (64 bits)',
    title: 'Instalar SecretArea en Linux',
    subtitle: 'Desde la preparación del sistema hasta la instalación: todo lo que necesitas, paso a paso.',
    detectedArchHint:
      'Las versiones oficiales de Linux publican actualmente paquetes verificados de 64 bits x86_64 (.deb y .AppImage).',
  },
  progress: {
    label: 'Progreso de instalación',
    stageWord: 'Etapa',
    completedCountLabel: 'etapas completadas',
    markDone: 'Marcar etapa completada',
    markedDone: 'Completado',
    prevStage: 'Etapa anterior',
    nextStage: 'Siguiente etapa',
    stages: [
      { id: 'linux-stage-1', shortTitle: 'Identificar sistema' },
      { id: 'linux-stage-2', shortTitle: 'Arquitectura CPU' },
      { id: 'linux-stage-3', shortTitle: 'Preparar sistema' },
      { id: 'linux-stage-4', shortTitle: 'Elegir descarga' },
      { id: 'linux-stage-5', shortTitle: 'Instalar app' },
      { id: 'linux-stage-6', shortTitle: 'Abrir app' },
      { id: 'linux-stage-7', shortTitle: 'Solución de problemas' },
    ],
  },
  ui: {
    copy: 'Copiar',
    copied: '¡Copiado!',
    terminalLabel: 'Terminal',
    exampleOutputLabel: 'Ejemplo de mensaje en Terminal',
    supportedBadge: 'Compilación oficial disponible',
    unsupportedBadge: 'No compatible actualmente',
    recommendedBadge: 'Recomendado para principiantes',
    optionalBadge: 'Opcional · No obligatorio',
    requiredLabel: 'Recomendado',
    optionalLabel: 'Opcional',
    architectureLabel: 'Arquitectura',
  },
  stage1: {
    title: 'Identifica tu sistema Linux',
    intro:
      'Linux existe en varias distribuciones (como Ubuntu, Fedora o Arch). Comprobar cuál usas tarda menos de 15 segundos y te asegura seguir las instrucciones correctas.',
    shortcutCard: {
      title: 'Cómo abrir la Terminal',
      description:
        'La Terminal es una ventana de texto donde puedes pegar comandos cortos. Pulsa este atajo de teclado al mismo tiempo:',
      keys: ['Ctrl', 'Alt', 'T'],
      fallbackTip:
        'Si no ocurre nada (por ejemplo en algunos entornos Fedora o KDE), abre el menú de Aplicaciones, escribe «Terminal» o «Konsole» y haz clic en él.',
    },
    osReleaseCmd: {
      id: 'os-release',
      label: 'Comprobar tu distribución Linux y versión',
      command: 'cat /etc/os-release',
      explanation:
        'Lee de forma segura un archivo informativo del sistema y muestra el nombre y la versión de tu distribución (fíjate en las líneas NAME y VERSION_ID). No modifica nada.',
    },
    osReleaseExamplesTitle: 'Ejemplos habituales que puedes ver:',
    osReleaseExamples: [
      { distro: 'Ubuntu', family: 'Basada en Debian (.deb)', sampleLine: 'NAME="Ubuntu" · VERSION_ID="24.04"' },
      { distro: 'Debian', family: 'Basada en Debian (.deb)', sampleLine: 'NAME="Debian GNU/Linux"' },
      { distro: 'Linux Mint', family: 'Basada en Debian (.deb)', sampleLine: 'NAME="Linux Mint"' },
      { distro: 'Fedora', family: 'Basada en RPM (AppImage)', sampleLine: 'NAME="Fedora Linux"' },
      { distro: 'Arch Linux', family: 'Basada en Arch (AppImage)', sampleLine: 'NAME="Arch Linux"' },
      { distro: 'openSUSE', family: 'Basada en SUSE (AppImage)', sampleLine: 'NAME="openSUSE Tumbleweed"' },
      {
        distro: 'Otras distribuciones',
        family: 'Pop!_OS, Zorin OS, Manjaro, etc.',
        sampleLine: 'Revisa ID_LIKE= para saber si deriva de ubuntu/debian',
      },
    ],
    kernelCmd: {
      id: 'uname-r',
      label: 'Ver la versión del kernel Linux en ejecución',
      command: 'uname -r',
      explanation:
        'Muestra la versión activa del kernel Linux (por ejemplo 6.8.0-45-generic). Es útil para diagnóstico o comprobar compatibilidad.',
    },
  },
  stage2: {
    title: 'Comprueba la arquitectura de tu CPU',
    intro:
      'Antes de descargar ningún paquete, verifica la arquitectura de tu sistema operativo para evitar descargar una compilación incompatible.',
    unameCmd: {
      id: 'uname-m',
      label: 'Comprobar la arquitectura de tu sistema',
      command: 'uname -m',
      explanation:
        'Muestra un identificador corto que describe la arquitectura de tu sistema operativo Linux actual.',
    },
    osArchImportantNoteTitle: 'Por qué importa la arquitectura del sistema operativo',
    osArchImportantNoteBody:
      'La arquitectura de tu sistema operativo Linux (mostrada por uname -m) es la que determina qué paquete de aplicación puede ejecutarse, no solo el procesador físico. Por ejemplo, un sistema operativo de 32 bits instalado en un equipo de 64 bits sigue requiriendo binarios de 32 bits.',
    interactivePickerLabel: 'Selecciona el resultado que mostró uname -m para comprobar compatibilidad:',
    tableHeaders: {
      output: 'Salida en Terminal',
      architecture: 'Arquitectura',
      choice: 'Elección de descarga',
      status: 'Estado',
    },
    rows: [
      {
        arch: 'x86_64',
        output: 'x86_64',
        architectureName: 'Linux x64 / AMD64',
        downloadChoice: 'Paquete oficial x64 (.deb o .AppImage)',
        supported: true,
        statusLabel: 'Compatible',
        explanation:
          'Tu sistema ejecuta Linux estándar de 64 bits para PC (x86_64 / amd64). Ambas compilaciones oficiales de SecretArea para Linux (.deb y .AppImage) son compatibles.',
      },
      {
        arch: 'aarch64',
        output: 'aarch64',
        architectureName: 'Linux ARM64',
        downloadChoice: 'No hay compilación oficial Linux ARM64 publicada actualmente',
        supported: false,
        statusLabel: 'No compatible',
        explanation:
          'Las versiones oficiales de SecretArea para Linux actualmente solo apuntan a x86_64 (Intel/AMD de 64 bits). No descargues paquetes x86_64 en dispositivos ARM64.',
      },
      {
        arch: 'armv7l',
        output: 'armv7l',
        architectureName: 'Linux ARM 32 bits',
        downloadChoice: 'No hay compilación oficial Linux ARM32 disponible',
        supported: false,
        statusLabel: 'No compatible',
        explanation:
          'SecretArea Desktop no publica una compilación ARM de 32 bits (armv7l). Nunca intentes usar paquetes x64 o ARM64 en un sistema ARM32.',
      },
    ],
  },
  stage3: {
    title: 'Prepara tu sistema Linux',
    intro:
      'Actualizar el sistema antes de instalar aplicaciones de escritorio ayuda a prevenir errores de librerías faltantes. Selecciona tu distribución abajo y ejecuta solo los comandos de tu propio sistema.',
    safetyBannerTitle: 'Importante: no mezcles gestores de paquetes',
    safetyBannerBody:
      'Cada familia Linux usa su propio gestor oficial (apt en Ubuntu/Debian, dnf en Fedora, pacman en Arch, zypper en openSUSE). Usa solo la pestaña que coincida con tu resultado de la Etapa 1 y no ejecutes herramientas de desarrollo opcionales salvo que las necesites.',
    distroPickerLabel: 'Elige tu distribución Linux:',
    distros: {
      ubuntu: {
        key: 'ubuntu',
        name: 'Ubuntu / Debian / Linux Mint',
        examples: 'También válido para Pop!_OS, Zorin OS, elementary OS, MX Linux',
        packageManager: 'apt',
        summary: 'Actualiza los índices de paquetes y aplica actualizaciones del sistema con apt.',
        updateCommand: {
          id: 'prep-ubuntu-update',
          label: '1. Actualizar índices y sistema (Recomendado)',
          command: 'sudo apt update && sudo apt upgrade -y',
          explanation:
            'apt update actualiza la información de paquetes disponibles; apt upgrade instala las actualizaciones disponibles en tu equipo.',
        },
        basicToolsCommand: {
          id: 'prep-ubuntu-tools',
          label: '2. Instalar herramientas básicas comunes (Opcional)',
          command: 'sudo apt install -y curl wget git',
          optionalBadge: 'Opcional',
          explanation:
            'curl, wget y git son utilidades comunes en muchos flujos de Linux. Puedes omitirlo si solo descargas el .deb o .AppImage desde el navegador.',
        },
        optionalToolsCommand: {
          id: 'prep-ubuntu-build',
          label: '3. Herramientas de compilación y kernel (Opcional — NO obligatorias para SecretArea)',
          command: 'sudo apt install -y build-essential dkms linux-headers-$(uname -r)',
          optionalBadge: 'Desarrollo · No obligatorio',
          explanation:
            'build-essential, dkms y linux-headers son herramientas de compilación para desarrolladores. NO son necesarias para instalar ni ejecutar SecretArea.',
        },
        notes: [
          'Lee siempre el resumen de cambios que muestra apt antes de confirmar.',
          'No instales build-essential ni cabeceras del kernel salvo que otra herramienta lo requiera.',
        ],
      },
      fedora: {
        key: 'fedora',
        name: 'Fedora',
        examples: 'Fedora Workstation, KDE Plasma Spin, Nobara',
        packageManager: 'dnf',
        summary: 'Mantén al día las librerías del sistema usando el gestor oficial DNF.',
        updateCommand: {
          id: 'prep-fedora-update',
          label: '1. Refrescar metadatos y actualizar paquetes (Recomendado)',
          command: 'sudo dnf upgrade --refresh',
          explanation:
            'DNF comprueba los repositorios oficiales de Fedora y te pedirá confirmación antes de aplicar actualizaciones.',
        },
        basicToolsCommand: {
          id: 'prep-fedora-tools',
          label: '2. Instalar utilidades básicas (Opcional)',
          command: 'sudo dnf install -y curl wget git',
          optionalBadge: 'Opcional',
          explanation:
            'Instala curl, wget y git desde los repositorios oficiales de Fedora.',
        },
        notes: [
          'Fedora usa paquetes .rpm de forma nativa; para SecretArea Desktop descarga el .AppImage oficial en la Etapa 4 (no intentes instalar el .deb en Fedora).',
        ],
      },
      arch: {
        key: 'arch',
        name: 'Arch Linux / Manjaro',
        examples: 'Arch Linux, EndeavourOS, Manjaro, Garuda',
        packageManager: 'pacman',
        summary: 'Realiza una sincronización y actualización completa con Pacman.',
        updateCommand: {
          id: 'prep-arch-update',
          label: '1. Sincronizar y actualizar el sistema (Recomendado)',
          command: 'sudo pacman -Syu',
          explanation:
            'Pacman actualiza las bases de datos y todos los paquetes juntos de forma segura (evita actualizaciones parciales en sistemas Arch).',
        },
        basicToolsCommand: {
          id: 'prep-arch-tools',
          label: '2. Instalar utilidades comunes (Opcional)',
          command: 'sudo pacman -S --needed curl wget git',
          optionalBadge: 'Opcional',
          explanation:
            'Instala curl, wget y git solo si aún no están presentes (--needed).',
        },
        notes: [
          'En sistemas basados en Arch, utiliza la compilación oficial .AppImage de la Etapa 4.',
        ],
      },
      opensuse: {
        key: 'opensuse',
        name: 'openSUSE',
        examples: 'openSUSE Leap y openSUSE Tumbleweed',
        packageManager: 'zypper',
        summary: 'Actualiza repositorios y paquetes usando Zypper.',
        updateCommand: {
          id: 'prep-suse-update',
          label: '1. Refrescar y actualizar paquetes (openSUSE Leap)',
          command: 'sudo zypper refresh && sudo zypper update',
          explanation:
            'Actualiza los metadatos de repositorios e instala actualizaciones oficiales. Nota: en openSUSE Tumbleweed usa sudo zypper dup en lugar de zypper update.',
        },
        basicToolsCommand: {
          id: 'prep-suse-tools',
          label: '2. Instalar utilidades comunes (Opcional)',
          command: 'sudo zypper install curl wget git',
          optionalBadge: 'Opcional',
          explanation:
            'Instala curl, wget y git mediante el gestor oficial Zypper.',
        },
        notes: [
          'Los usuarios de openSUSE deben usar el paquete portátil .AppImage de la Etapa 4.',
        ],
      },
      other: {
        key: 'other',
        name: 'Otras distribuciones Linux',
        examples: 'Alpine, Void, Solus, Gentoo, NixOS, etc.',
        packageManager: 'Gestor oficial de la distribución',
        summary: 'Utiliza el gestor de paquetes y la documentación oficial de tu distribución.',
        notes: [
          'No copies comandos de apt, dnf, pacman o zypper en una distribución que no utilice ese gestor.',
          'Actualiza tu sistema mediante su herramienta oficial y confirma que usas glibc estándar y arquitectura x86_64 antes de usar el AppImage.',
        ],
        warningNote:
          'Algunas distribuciones especializadas sin glibc estándar (como Alpine Linux con musl) pueden requerir capas de compatibilidad adicionales para ejecutar AppImages de Electron.',
      },
    },
    terminalNoticesTitle: 'Guía de avisos y preguntas habituales de la Terminal',
    terminalNoticesSubtitle:
      'Si nunca has usado la Terminal, lee estas explicaciones breves antes de ejecutar comandos.',
    terminalNotices: [
      {
        id: 'notice-yn',
        promptSnippet: 'Do you want to continue? [Y/n]',
        title: 'Confirmación ([Y/n] o [y/N])',
        bullets: [
          'Pulsa Y y luego Enter para continuar, o N y luego Enter para cancelar.',
          'La letra mayúscula indica la opción predeterminada (en [Y/n], pulsar Enter directamente acepta Sí).',
          'Lee siempre el mensaje anterior antes de confirmar y nunca pulses Y automáticamente en comandos desconocidos.',
        ],
      },
      {
        id: 'notice-sudo',
        promptSnippet: '[sudo] password for username:',
        title: 'Contraseña invisible en Terminal',
        bullets: [
          'Escribe la contraseña normal de tu cuenta Linux y pulsa Enter.',
          'Por seguridad, la Terminal no muestra letras, puntos ni asteriscos mientras escribes. Esto es completamente normal.',
          'Comprueba que Bloq Mayús (Caps Lock) no esté activado.',
        ],
      },
      {
        id: 'notice-perm',
        promptSnippet: 'Permission denied',
        title: 'Permission denied (Permiso denegado)',
        bullets: [
          'Intentaste modificar un área del sistema o ejecutar un archivo sin permiso de ejecución.',
          'Para un AppImage, aplica primero chmod +x. Para instalar paquetes del sistema (apt install), antepón sudo.',
        ],
      },
      {
        id: 'notice-notfound',
        promptSnippet: 'Command not found',
        title: 'Command not found (Comando no encontrado)',
        bullets: [
          'Hay un error tipográfico en el comando, el programa no está instalado o usaste el gestor de otra distribución (por ej. apt en Fedora).',
          'Revisa la ortografía y asegúrate de estar siguiendo las instrucciones de tu distribución.',
        ],
      },
      {
        id: 'notice-locate',
        promptSnippet: 'Unable to locate package',
        title: 'Unable to locate package (Paquete no encontrado)',
        bullets: [
          'Tu lista local de paquetes puede estar desactualizada (ejecuta sudo apt update primero) o el nombre difiere.',
          'Al instalar un archivo .deb local con apt, recuerda incluir ./ delante (ej.: sudo apt install ./SecretArea*.deb).',
        ],
      },
      {
        id: 'notice-ssh',
        promptSnippet: 'Are you sure you want to continue connecting (yes/no/[fingerprint])?',
        title: 'Confirmación de conexión SSH',
        bullets: [
          'Aparece al conectarte por SSH a un servidor remoto por primera vez.',
          'Escribe yes únicamente si reconoces y confías en el servidor y verificaste su huella digital. Nunca aceptes huellas desconocidas sin comprobarlas.',
        ],
        isSshWarning: true,
      },
    ],
  },
  stage4: {
    title: 'Elige la descarga correcta de SecretArea',
    intro:
      'Cada botón enlaza directamente con la última versión oficial en GitHub Releases de SecretArea, sin números de versión fijos ni espejos de terceros.',
    beginnerRecommendationTitle: '¿Qué archivo conviene a principiantes?',
    beginnerRecommendationBody:
      'Si usas Ubuntu, Debian, Linux Mint, Pop!_OS o Zorin OS en un PC de 64 bits x86_64, elige el paquete .deb para integrarlo en tu menú de aplicaciones. Si usas Fedora, Arch, openSUSE o prefieres un archivo portátil único, elige .AppImage.',
    unsupportedTitle: 'No hay compilación oficial de Linux compatible para esta arquitectura de CPU',
    unsupportedBody:
      'Según tu selección en la Etapa 2, tu sistema utiliza una arquitectura sin lanzamiento oficial de SecretArea para Linux.',
    unsupportedDetails: [
      'Los archivos publicados en GitHub Releases actualmente solo incluyen compilaciones Linux x86_64 / amd64 (PC de 64 bits) en formatos .deb y .AppImage.',
      'Descargar un paquete x86_64 en ARM64 (aarch64) o ARM de 32 bits (armv7l) fallará por incompatibilidad de arquitectura.',
      'Consulta la página oficial de lanzamientos o pregúntanos en Discord sobre futuras arquitecturas compatibles.',
    ],
    switchToX64Btn: 'Volver a las descargas x86_64',
    debCard: {
      title: 'Paquete DEB (Instalador)',
      badge: 'Familia Debian / Ubuntu',
      archBadge: 'x86_64 / amd64 · 64 bits',
      compatibility: 'Ubuntu, Debian, Linux Mint, Pop!_OS, Zorin OS',
      description:
        'Paquete oficial Debian que instala SecretArea en el sistema y añade automáticamente un acceso directo al menú de Aplicaciones.',
      fileName: 'SecretArea-linux-amd64.deb',
      downloadBtn: 'Descargar último .deb',
      recommendedTag: 'Ideal en Ubuntu / Debian',
    },
    appImageCard: {
      title: 'AppImage (Portátil)',
      badge: 'Linux x86_64 universal',
      archBadge: 'x86_64 / x64 · 64 bits',
      compatibility: 'Fedora, Arch, openSUSE, Ubuntu y otras distros x86_64',
      description:
        'Ejecutable portátil autónomo que funciona sin alterar paquetes del sistema. Ideal fuera de distribuciones Debian.',
      fileName: 'SecretArea-linux-x86_64.AppImage',
      downloadBtn: 'Descargar último .AppImage',
    },
    releaseSourceNote:
      'Todos los enlaces apuntan dinámicamente a la última versión oficial en github.com/secretarea1337/secretarea-desktop.',
  },
  stage5: {
    title: 'Instalar SecretArea',
    intro:
      'Selecciona el método que corresponde al archivo descargado en la Etapa 4 y sigue los pasos numerados.',
    debMethod: {
      tabLabel: 'Método 1: Paquete .deb',
      title: 'Instalar con el paquete .deb (Ubuntu / Debian / Mint)',
      subtitle: 'Sigue estos 5 pasos sencillos para instalar limpiamente con apt.',
      steps: [
        {
          title: 'Descarga el paquete .deb',
          description:
            'Pulsa «Descargar último .deb» en la Etapa 4 para guardar SecretArea-linux-amd64.deb en tu carpeta Descargas.',
        },
        {
          title: 'Abre la Terminal',
          description:
            'Pulsa Ctrl + Alt + T en tu teclado (o abre Terminal desde el menú Aplicaciones).',
        },
        {
          title: 'Ve a tu carpeta Descargas',
          description: 'Entra en la carpeta donde se guardó el archivo (si tu sistema está en español, usa cd ~/Descargas) :',
          command: 'cd ~/Downloads',
          tip: 'Si tu carpeta personal se llama «Descargas» en lugar de «Downloads», ejecuta cd ~/Descargas.',
        },
        {
          title: 'Instala SecretArea con apt',
          description:
            'Ejecuta el comando siguiente. El prefijo ./ indica a apt que instale el archivo local y resuelva automáticamente las dependencias:',
          command: 'sudo apt install ./SecretArea*.deb',
          promptExample: '[sudo] password for username:\nDo you want to continue? [Y/n]',
          promptGuidance:
            'Introduce primero tu contraseña de Linux (no se verá al escribir) y pulsa Enter. Cuando apt muestre SecretArea y sus dependencias y pregunte [Y/n], confirma que aparece SecretArea y pulsa Y + Enter.',
        },
        {
          title: 'Finaliza y abre desde Aplicaciones',
          description:
            'Cuando termine sin errores, abre el menú de Aplicaciones y busca SecretArea.',
        },
      ],
      warningTitle: 'Consejo de seguridad para paquetes .deb',
      warningBody:
        'No extraigas manualmente el contenido del .deb ni muevas archivos del sistema a mano. Deja siempre que apt (o el instalador oficial) gestione la instalación.',
    },
    appImageMethod: {
      tabLabel: 'Método 2: .AppImage',
      title: 'Ejecutar con el .AppImage portátil',
      subtitle: 'AppImage no requiere una instalación tradicional: solo das permiso de ejecución y lo abres.',
      steps: [
        {
          title: 'Descarga el archivo .AppImage',
          description:
            'Pulsa «Descargar último .AppImage» en la Etapa 4 para guardar SecretArea-linux-x86_64.AppImage.',
        },
        {
          title: 'Abre la Terminal',
          description: 'Pulsa Ctrl + Alt + T (o abre Terminal / Konsole desde Aplicaciones).',
        },
        {
          title: 'Entra en tu carpeta de descargas',
          description: 'Ve a la carpeta donde guardaste el archivo (o cd ~/Descargas si tu carpeta está en español):',
          command: 'cd ~/Downloads',
        },
        {
          title: 'Concede permiso de ejecución',
          description:
            'Por seguridad, Linux impide ejecutar archivos recién descargados como programas. Este comando activa el permiso:',
          command: 'chmod +x SecretArea*.AppImage',
          tip: 'Sin Terminal: clic derecho en el archivo -> Propiedades -> Permisos -> activa «Permitir ejecutar el archivo como un programa».',
        },
        {
          title: 'Inicia SecretArea',
          description:
            'Ejecuta el AppImage directamente desde Terminal (o haz doble clic desde tu gestor de archivos):',
          command: './SecretArea*.AppImage',
        },
      ],
      fuseTitle: 'Nota sobre compatibilidad con FUSE',
      fuseBody:
        'Un AppImage no necesita instalación clásica de paquetes, pero algunas distribuciones (según su versión y el formato AppImage) pueden requerir un paquete de compatibilidad FUSE 2 para montarlo y ejecutarlo. Consulta la documentación oficial de tu distribución antes de instalar FUSE.',
      guiPermissionTip:
        'Consejo: mueve SecretArea-linux-x86_64.AppImage a una carpeta fija como ~/Applications para no borrarlo accidentalmente al limpiar Descargas.',
    },
  },
  stage6: {
    title: 'Abrir SecretArea',
    intro: '¡Todo listo! Así puedes iniciar SecretArea Desktop cuando quieras.',
    debLaunch: {
      title: 'Si instalaste el paquete .deb',
      description: 'SecretArea queda integrado en tu escritorio como cualquier aplicación nativa.',
      steps: [
        'Abre el menú de Aplicaciones (o pulsa la tecla Super / Windows).',
        'Escribe SecretArea en el buscador.',
        'Haz clic en el icono de SecretArea para abrir la aplicación.',
      ],
    },
    appImageLaunch: {
      title: 'Si utilizas el archivo .AppImage',
      description: 'Ejecuta el archivo directamente desde donde lo guardaste.',
      steps: [
        'Haz doble clic en SecretArea-linux-x86_64.AppImage en tu gestor de archivos (tras activar chmod +x en la Etapa 5).',
        'O abre la Terminal en esa carpeta y ejecuta:',
      ],
      command: './SecretArea*.AppImage',
    },
    verifyTipTitle: 'Lista rápida del primer inicio',
    verifyTipBody:
      'Espera unos segundos la primera vez mientras se inicia. Para futuras versiones, vuelve siempre a esta página oficial o a nuestros GitHub Releases oficiales.',
  },
  stage7: {
    title: 'Solución de problemas y Preguntas Frecuentes',
    intro:
      '¿Apareció un aviso o error? Pulsa cualquier apartado para saber qué significa, por qué sucede y cómo resolverlo de forma segura.',
    labels: {
      meaning: 'Qué significa',
      whyItHappens: 'Por qué ocurre',
      solution: 'Solución segura',
      whenToStop: 'Cuándo detenerse y pedir ayuda',
    },
    items: [
      {
        id: 'ts-appimage-wont-open',
        title: 'El AppImage no se abre',
        categoryBadge: 'AppImage',
        meaning: 'No ocurre nada al hacer doble clic o se cierra al instante en Terminal.',
        whyItHappens:
          'Falta permiso de ejecución, falta la capa FUSE en tu distribución, o la arquitectura no es x86_64.',
        solutionSteps: [
          'Comprueba primero con uname -m que tu sistema es x86_64.',
          'Ejecuta ./SecretArea*.AppImage en Terminal para ver el error exacto.',
          'Si indica Permission denied, ejecuta primero chmod +x SecretArea*.AppImage.',
          'Si el error menciona específicamente FUSE / libfuse.so.2 faltante, instala el paquete FUSE 2 oficial documentado por tu distribución.',
        ],
        safeCommand: 'chmod +x SecretArea*.AppImage && ./SecretArea*.AppImage',
        whenToStop:
          'Detente y comparte la salida exacta de Terminal en Discord si falta una librería desconocida.',
      },
      {
        id: 'ts-permission-denied',
        title: 'Permission denied (Permiso denegado)',
        categoryBadge: 'Permisos',
        meaning: 'Linux bloqueó la ejecución del archivo o la escritura en una carpeta protegida.',
        whyItHappens:
          'El archivo descargado no tiene permiso ejecutable o ejecutaste apt install sin sudo.',
        solutionSteps: [
          'Para AppImage, asigna permiso con chmod +x SecretArea*.AppImage.',
          'Para instalar el .deb en Ubuntu/Debian, usa sudo delante de apt install.',
          'Nunca uses chmod 777 sobre directorios del sistema.',
        ],
        whenToStop:
          'Si tu cuenta no tiene permisos sudo (por ejemplo en un equipo de trabajo o escuela), consulta al administrador.',
      },
      {
        id: 'ts-command-not-found',
        title: 'Command not found (Comando no encontrado)',
        categoryBadge: 'Terminal',
        meaning: 'La Terminal no encontró el programa que escribiste.',
        whyItHappens:
          'Error tipográfico, olvidar ./ delante de un AppImage en la carpeta actual, o usar comandos de otra distro (como apt en Fedora).',
        solutionSteps: [
          'Revisa el comando letra por letra.',
          'Para iniciar el AppImage en la carpeta actual, incluye ./ al principio (./SecretArea*.AppImage).',
          'Asegúrate de usar el gestor de paquetes de tu distribución (apt, dnf, pacman o zypper).',
        ],
        whenToStop:
          'Si comandos básicos como uname o cat fallan, detente y revisa tu entorno de shell.',
      },
      {
        id: 'ts-missing-deps',
        title: 'Dependencias faltantes',
        categoryBadge: 'Paquetes',
        meaning: 'El paquete requiere una librería de los repositorios oficiales que aún no está instalada.',
        whyItHappens:
          'El índice de paquetes está desactualizado o intentaste instalar el .deb con dpkg -i en vez de apt install.',
        solutionSteps: [
          'Usa siempre sudo apt install ./SecretArea*.deb en lugar de dpkg -i para que apt resuelva dependencias.',
          'Si un intento previo con dpkg dejó dependencias rotas, repáralas de forma segura:',
        ],
        safeCommand: 'sudo apt update && sudo apt --fix-broken install',
        whenToStop:
          'Si apt propone eliminar paquetes esenciales del escritorio, pulsa N para cancelar y pide soporte.',
      },
      {
        id: 'ts-install-failed',
        title: 'Falló la instalación del paquete',
        categoryBadge: 'Instalación .deb',
        meaning: 'El gestor de paquetes se detuvo antes de completar la instalación.',
        whyItHappens:
          'Descarga incompleta, carpeta equivocada en Terminal u otro gestor de actualizaciones abierto al mismo tiempo.',
        solutionSteps: [
          'Verifica tu ubicación y archivo con pwd y ls SecretArea*.deb.',
          'Cierra la tienda gráfica de software o Synaptic mientras instalas desde Terminal.',
          'Si el archivo está incompleto, bórralo y descárgalo de nuevo en la Etapa 4.',
        ],
        whenToStop:
          'Si indica disco lleno o bloqueo de dpkg persistente tras reiniciar, solicita ayuda.',
      },
      {
        id: 'ts-wrong-arch',
        title: 'Arquitectura de CPU incorrecta',
        categoryBadge: 'Arquitectura',
        meaning: 'El paquete fue compilado para un procesador distinto al de tu sistema.',
        whyItHappens:
          'Las compilaciones oficiales Linux de SecretArea son solo x86_64 (amd64) y no funcionan en dispositivos aarch64 (ARM64) o armv7l (ARM32).',
        solutionSteps: [
          'Ejecuta uname -m en Terminal.',
          'Si muestra x86_64, confirma que descargaste SecretArea-linux-amd64.deb o SecretArea-linux-x86_64.AppImage.',
          'Si muestra aarch64 o armv7l, elimina el archivo x86_64: no hay compilación ARM Linux oficial disponible.',
        ],
        safeCommand: 'uname -m',
        whenToStop:
          'Nunca fuerces la instalación con --force-architecture; las arquitecturas ARM incompatibles no pueden ejecutar binarios x86_64.',
      },
      {
        id: 'ts-not-in-apps',
        title: 'La aplicación no aparece en Aplicaciones',
        categoryBadge: 'Menú',
        meaning: 'SecretArea no sale al buscar en el menú de aplicaciones.',
        whyItHappens:
          'Los AppImage son portátiles y no crean accesos directos en el menú por sí solos, o la caché del menú tras instalar el .deb aún no se actualizó.',
        solutionSteps: [
          'Si usas AppImage, ábrelo directamente con doble clic o ./SecretArea*.AppImage.',
          'Si instalaste el .deb, cierra sesión y vuelve a entrar, o comprueba con which secretarea.',
        ],
        whenToStop:
          'Si el .deb finalizó correctamente pero no aparece ni el binario ni el icono, comparte la salida en Discord.',
      },
      {
        id: 'ts-blank-window',
        title: 'La aplicación se abre con una ventana en blanco o negra',
        categoryBadge: 'Pantalla / GPU',
        meaning: 'SecretArea arranca pero su ventana permanece vacía o negra.',
        whyItHappens:
          'Incompatibilidad puntual entre ciertos drivers gráficos Linux o compositores Wayland/X11 y la aceleración GPU.',
        solutionSteps: [
          'Actualiza tu sistema y controladores gráficos desde el actualizador oficial de tu distribución.',
          'Prueba iniciar desde Terminal desactivando la aceleración GPU por hardware:',
        ],
        safeCommand: './SecretArea*.AppImage --disable-gpu',
        whenToStop:
          'Si continúa en negro incluso con --disable-gpu, guarda el registro de la Terminal y contacta a soporte.',
      },
      {
        id: 'ts-sudo-password',
        title: 'La Terminal pide contraseña',
        categoryBadge: 'Aviso principiante',
        meaning: 'Aparece [sudo] password for ... y no ves caracteres al escribir.',
        whyItHappens:
          'Linux oculta completamente la contraseña (sin puntos ni asteriscos) para proteger tu privacidad.',
        solutionSteps: [
          'Escribe tu contraseña de usuario de Linux con cuidado y pulsa Enter.',
          'Revisa que Bloq Mayús esté desactivado.',
          'Usa sudo solo para instalar el .deb o actualizar paquetes, nunca para ejecutar el AppImage.',
        ],
        whenToStop:
          'Si olvidaste tu contraseña o aparece "not in the sudoers file", consulta con el propietario del equipo.',
      },
      {
        id: 'ts-yn-confirm',
        title: 'La Terminal pide confirmación Y/n',
        categoryBadge: 'Aviso principiante',
        meaning: 'El gestor de paquetes pregunta Do you want to continue? [Y/n].',
        whyItHappens:
          'Te pide revisar qué paquetes va a instalar o actualizar antes de aplicar cambios.',
        solutionSteps: [
          'Lee la lista de paquetes mostrada justo encima.',
          'Si todo corresponde a SecretArea y sus dependencias estándar, pulsa Y y luego Enter.',
          'Si ves eliminaciones inesperadas de paquetes del sistema, pulsa N y Enter para cancelar con seguridad.',
        ],
        whenToStop:
          'Nunca aceptes a ciegas confirmaciones que propongan eliminar paquetes críticos de tu escritorio.',
      },
    ],
  },
};
