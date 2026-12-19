import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'fr' | 'es' | 'ar';

interface Translations {
    [key: string]: {
        [lang in Language]: string;
    };
}

export const translations: Translations = {









    'Two Players. Endless Fun.': {
        en: 'Two Players. Endless Fun.',
        fr: 'Deux Joueurs. Plaisir Infini.',
        es: 'Dos Jugadores. Diversión Sin Fin.',
        ar: 'لاعبان. متعة لا تنتهي.'
    },
    'Explore a curated collection of popular PC games, featuring online co-op, local multiplayer, and competitive experiences.': {
        en: 'Explore a curated collection of popular PC games, featuring online co-op, local multiplayer, and competitive experiences.',
        fr: 'Explorez une collection de jeux PC populaires en coop en ligne, multijoueur local et expériences compétitives.',
        es: 'Explora una colección curada de juegos populares para PC, con cooperativo en línea, multijugador local y experiencias competitivas.',
        ar: 'استكشف مجموعة مختارة من ألعاب الحاسوب الشهيرة، تشمل اللعب التعاوني عبر الإنترنت، وتعدد اللاعبين المحلي، والمنافسات الحماسية.'
    },
    'All Co-op Games': { en: 'All Co-op Games', fr: 'Tous les Jeux Coop', es: 'Todos los Juegos Coop', ar: 'جميع الألعاب التعاونية' },
    'Online Co-op': { en: 'Online Co-op', fr: 'Coop en Ligne', es: 'Cooperativo en Línea', ar: 'لعب تعاوني أونلاين' },
    'Split Screen / Local': { en: 'Split Screen / Local', fr: 'Écran Partagé / Local', es: 'Pantalla Dividida / Local', ar: 'شاشة منقسمة / محلي' },
    'Campaign & Story': { en: 'Campaign & Story', fr: 'Campagne & Histoire', es: 'Campaña e Historia', ar: 'طور القصة والحملة' },
    'Search co-op games...': { en: 'Search co-op games...', fr: 'Rechercher des jeux coop...', es: 'Buscar juegos cooperativos...', ar: 'ابحث في الألعاب التعاونية...' },
    'Play Now': { en: 'Play Now', fr: 'Jouer Maintenant', es: 'Jugar Ahora', ar: 'العب الآن' },
    '2-PLAYER CO-OP': { en: '2-PLAYER CO-OP', fr: 'COOP 2 JOUEURS', es: 'COOPERATIVO 2J', ar: 'لعب تعاوني لشخصين' },
    '2 Players': { en: '2 Players', fr: '2 Joueurs', es: '2 Jugadores', ar: 'لاعبان' },
    'No games found': { en: 'No games found', fr: 'Aucun jeu trouvé', es: 'No se encontraron juegos', ar: 'لم يتم العثور على ألعاب' },
    'Try adjusting your search query or reset the filter.': {
        en: 'Try adjusting your search query or reset the filter.',
        fr: 'Essayez d\'ajuster votre recherche ou réinitialisez le filtre.',
        es: 'Intenta ajustar tu búsqueda o restablecer el filtro.',
        ar: 'جرّب تعديل كلمة البحث أو إعادة تعيين الفلتر.'
    },
    'Reset Filters': { en: 'Reset Filters', fr: 'Réinitialiser les filtres', es: 'Restablecer filtros', ar: 'إعادة ضبط الفلاتر' },
    'All games verified for 2-player co-op, split-screen or online multiplayer experiences.': {
        en: 'All games verified for 2-player co-op, split-screen or online multiplayer experiences.',
        fr: 'Tous les jeux sont vérifiés pour la coop à deux, l\'écran partagé ou le multijoueur en ligne.',
        es: 'Todos los juegos verificados para cooperativo de 2 jugadores, pantalla dividida o multijugador en línea.',
        ar: 'تم التحقق من توافق كافة الألعاب لتجارب اللعب الثنائي، الشاشة المنقسمة واللعب الجماعي أونلاين.'
    },
    'Community': { en: 'Community', fr: 'Communauté', es: 'Comunidad', ar: 'مجتمعنا' },
    'Reports & Fixes': { en: 'Reports & Fixes', fr: 'Signalements & Correctifs', es: 'Reportes y Correcciones', ar: 'البلاغات والإصلاحات' },
    'Broken Links & User Reports': { en: 'Broken Links & User Reports', fr: 'Liens brisés & Signalements', es: 'Enlaces caídos y Reportes', ar: 'الروابط المعطلة وبلاغات الأعضاء' },
    'Report an Issue': { en: 'Report an Issue', fr: 'Signaler un problème', es: 'Reportar un problema', ar: 'الإبلاغ عن مشكلة في المحتوى' },
    'Send to Admin Page': { en: 'Send to Admin Page', fr: 'Envoyer à l\'administration', es: 'Enviar a la página de admin', ar: 'إرسال لصفحة الإدارة' },
    'Report Sent to Admin!': { en: 'Report Sent to Admin!', fr: 'Signalement envoyé à l\'admin !', es: '¡Reporte enviado al admin!', ar: 'تم إرسال البلاغ للإدارة بنجاح!' },
    'Link Fixed by Admin': { en: 'Link Fixed by Admin', fr: 'Lien vérifié et corrigé', es: 'Enlace verificado y corregido', ar: 'تم فحص وإصلاح الرابط من الإدارة' },
    'Fix It Now': { en: 'Fix It Now', fr: 'Corriger maintenant', es: 'Corregir ahora', ar: 'إصلاح الرابط الآن' },
    'Edit Fix Links': { en: 'Edit Fix Links', fr: 'Modifier les liens', es: 'Editar enlaces', ar: 'تعديل روابط الإصلاح' },
    'Needs Fix': { en: 'Needs Fix', fr: 'À corriger', es: 'Requiere corrección', ar: 'يحتاج إصلاحاً' },
    'Fix Download Links & Metadata': { en: 'Fix Download Links & Metadata', fr: 'Corriger les liens & métadonnées', es: 'Corregir enlaces y metadatos', ar: 'إصلاح روابط التحميل والبيانات' },
    'Updates the live links in details pages and marks the report as Fixed': { en: 'Updates the live links in details pages and marks the report as Fixed', fr: 'Met à jour les liens dans les détails et marque comme Corrigé', es: 'Actualiza los enlaces en detalles y marca como Arreglado', ar: 'يحدث الروابط المباشرة في صفحات التفاصيل ويحدد البلاغ كـ تم الإصلاح' },
    'Direct Download / Master Magnet Link': { en: 'Direct Download / Master Magnet Link', fr: 'Téléchargement Direct / Lien Magnet Principal', es: 'Descarga Directa / Enlace Magnet Principal', ar: 'التحميل المباشر / ملف الماغنت الرئيسي' },
    'Torrent / Magnet Link': { en: 'Torrent / Magnet Link', fr: 'Lien Torrent / Magnet', es: 'Enlace Torrent / Magnet', ar: 'رابط التورنت / الماغنت' },
    'Mega.nz Mirror Link': { en: 'Mega.nz Mirror Link', fr: 'Lien Miroir Mega.nz', es: 'Enlace Espejo Mega.nz', ar: 'رابط سيرفر Mega.nz البديل' },
    'Google Drive Link': { en: 'Google Drive Link', fr: 'Lien Google Drive', es: 'Enlace Google Drive', ar: 'رابط جوجل درايف' },
    'Apply Fix & Mark as Resolved': { en: 'Apply Fix & Mark as Resolved', fr: 'Appliquer le correctif & Marquer comme résolu', es: 'Aplicar corrección y marcar como resuelto', ar: 'تطبيق الإصلاح وتحديد البلاغ كمحلول' },
    'Saving Fix & Updating Item...': { en: 'Saving Fix & Updating Item...', fr: 'Enregistrement du correctif...', es: 'Guardando corrección...', ar: 'جارٍ حفظ الروابط وتحديث العنصر...' },
    'All Reports': { en: 'All Reports', fr: 'Tous les signalements', es: 'Todos los reportes', ar: 'كافة البلاغات' },
    'Pending': { en: 'Pending', fr: 'En attente', es: 'Pendiente', ar: 'قيد الانتظار' },
    'In Progress': { en: 'In Progress', fr: 'En cours', es: 'En progreso', ar: 'قيد المتابعة' },
    'Fixed': { en: 'Fixed', fr: 'Corrigé', es: 'Arreglado', ar: 'تم الإصلاح' },
    'Dismissed': { en: 'Dismissed', fr: 'Ignoré', es: 'Descartado', ar: 'مستبعد' },
    'Reported Issue': { en: 'Reported Issue', fr: 'Problème signalé', es: 'Problema reportado', ar: 'المشكلة المبلغ عنها' },

    'Upcoming Games Trailers': { en: 'Upcoming Games Trailers', fr: 'Bandes-annonces des Jeux à Venir', es: 'Tráilers de Próximos Juegos', ar: 'عروض الألعاب القادمة' },
    'Upcoming Games': { en: 'Upcoming Games', fr: 'Jeux à Venir', es: 'Próximos Juegos', ar: 'الألعاب القادمة' },
    'Trailers': { en: 'Trailers', fr: 'Bandes-annonces', es: 'Tráilers', ar: 'العروض' },
    'All Upcoming Game Reels': { en: 'All Upcoming Game Reels', fr: 'Tous les Jeux à Venir', es: 'Todos los Próximos Juegos', ar: 'أشرطة جميع الألعاب القادمة' },
    'Official Trailers & Reveals': { en: 'Official Reveals Trailers & GamePlay', fr: 'Bandes-annonces officielles, révélations & gameplay', es: 'Tráilers oficiales, revelaciones y jugabilidad', ar: 'العروض واستعراضات أسلوب اللعب الرسمية' },
    'Official Reveals Trailers & GamePlay': { en: 'Official Reveals Trailers & GamePlay', fr: 'Bandes-annonces officielles, révélations & gameplay', es: 'Tráilers oficiales, revelaciones y jugabilidad', ar: 'العروض واستعراضات أسلوب اللعب الرسمية' },
    'Watch the latest official 4K trailers, gameplay reveals, and exclusive announcements for the most anticipated upcoming titles.': { en: 'Watch the latest official 4K trailers, gameplay reveals, and exclusive announcements for the most anticipated upcoming titles.', fr: 'Regardez les dernières bandes-annonces 4K officielles, présentations de gameplay et annonces exclusives des titres les plus attendus.', es: 'Mira los últimos tráilers oficiales en 4K, revelaciones de jugabilidad y anuncios exclusivos de los títulos más esperados.', ar: 'شاهد أحدث العروض الرسمية بدقة 4K واستعراضات أسلوب اللعب والإعلانات الحصرية لأبرز الألعاب المرتقبة عالمياً.' },
    'Search upcoming games...': { en: 'Search upcoming games...', fr: 'Rechercher des jeux à venir...', es: 'Buscar próximos juegos...', ar: 'ابحث في الألعاب القادمة أو المطورين...' },
    'All Categories': { en: 'All Categories', fr: 'Toutes les catégories', es: 'Todas las categorías', ar: 'جميع الفئات' },
    'Action RPG': { en: 'Action RPG', fr: 'Action RPG', es: 'RPG de Acción', ar: 'أكشن آر بي جي' },
    'Open World': { en: 'Open World', fr: 'Monde Ouvert', es: 'Mundo Abierto', ar: 'عالم مفتوح' },
    'Shooter / FPS': { en: 'Shooter / FPS', fr: 'Tir / FPS', es: 'Disparos / FPS', ar: 'إطلاق نار / منظور أول' },
    'Sci-Fi & Horror': { en: 'Sci-Fi & Horror', fr: 'Science-fiction & Horreur', es: 'Ciencia Ficción y Terror', ar: 'خيال علمي ورعب' },
    'Adventure': { en: 'Adventure', fr: 'Aventure', es: 'Aventura', ar: 'مغامرات' },
    'Watch Trailers': { en: 'Watch Trailers', fr: 'Voir les bandes-annonces', es: 'Ver los tráilers', ar: 'مشاهدة العروض' },
    'Multi-Trailer Hub': { en: 'Multi-Trailer Hub', fr: 'Centre multi-vidéos', es: 'Centro multi-tráiler', ar: 'مركز العروض المتعددة' },
    'Select a trailer to watch': { en: 'Select a trailer to watch', fr: 'Sélectionnez une bande-annonce à regarder', es: 'Selecciona un tráiler para ver', ar: 'اختر العرض الدعائي للمشاهدة' },
    'Trailers Available': { en: 'Trailers Available', fr: 'Bandes-annonces disponibles', es: 'Tráilers disponibles', ar: 'عروض متوفرة' },
    'Copy Trailer Link': { en: 'Copy Trailer Link', fr: 'Copier le lien du tráiler', es: 'Copiar enlace del tráiler', ar: 'نسخ رابط العرض' },
    'Trailer Link Copied': { en: 'Trailer Link Copied', fr: 'Lien du tráiler copié', es: 'Enlace del tráiler copiado', ar: 'تم نسخ رابط العرض بنجاح' },
    'Open on YouTube': { en: 'Open on YouTube', fr: 'Ouvrir sur YouTube', es: 'Abrir en YouTube', ar: 'فتح على يوتيوب' },
    'How to add trailers in Google Sheet?': { en: 'How to manage trailers?', fr: 'Comment gérer les bandes-annonces ?', es: '¿Cómo gestionar tráilers?', ar: 'كيف تدير العروض؟' },
    'Google Sheet Integration Guide': { en: 'Catalog Guide', fr: 'Guide du catalogue', es: 'Guía del catálogo', ar: 'دليل الكتالوج' },
    'Featured Premiere': { en: 'Featured Premiere', fr: 'Première en vedette', es: 'Estreno destacado', ar: 'العرض الحصري المميز' },
    'Expected Release': { en: 'Expected Release', fr: 'Sortie prévue', es: 'Lanzamiento esperado', ar: 'تاريخ الإطلاق المتوقع' },
    'Target Platforms': { en: 'Target Platforms', fr: 'Plateformes cibles', es: 'Plataformas', ar: 'المنصات المدعومة' },
    'Studio / Publisher': { en: 'Studio / Publisher', fr: 'Studio / Éditeur', es: 'Estudio / Editor', ar: 'الاستوديو / الناشر' },
    'upcoming titles': { en: 'upcoming titles', fr: 'titres à venir', es: 'títulos próximos', ar: 'ألعاب قادمة' },
    'No matching trailers found': { en: 'No matching trailers found', fr: 'Aucune bande-annonce correspondante trouvée', es: 'No se encontraron tráilers coincidentes', ar: 'لم يتم العثور على عروض دعائية مطابقة' },
    'Try clearing your search query or choosing another category.': { en: 'Try clearing your search query or choosing another category.', fr: 'Essayez d\'effacer votre recherche ou de choisir une autre catégorie.', es: 'Intenta borrar tu búsqueda o elegir otra categoría.', ar: 'جرّب مسح نص البحث أو اختيار فئة أخرى.' },
    'Close Cinema Player': { en: 'Close Cinema Player', fr: 'Fermer le lecteur cinéma', es: 'Cerrar reproductor de cine', ar: 'إغلاق مشغل السينما' },
    'Switch Trailer': { en: 'Switch Trailer', fr: 'Changer de bande-annonce', es: 'Cambiar de tráiler', ar: 'تبديل العرض' },
    'Cinematic Mode': { en: 'Cinematic Mode', fr: 'Mode Cinématique', es: 'Modo Cinemático', ar: 'وضع السينما' },
    'Main Trailer': { en: 'Main Trailer', fr: 'Bande-annonce principale', es: 'Tráiler principal', ar: 'العرض الرئيسي' },
    'More Trailers': { en: 'More Trailers', fr: 'Autres bandes-annonces', es: 'Más tráilers', ar: 'عروض إضافية' },
    'Next Trailer': { en: 'Next Trailer', fr: 'Bande-annonce suivante', es: 'Siguiente tráiler', ar: 'العرض التالي' },
    'Previous Trailer': { en: 'Previous Trailer', fr: 'Bande-annonce précédente', es: 'Tráiler anterior', ar: 'العرض السابق' },
    'Next Game': { en: 'Next Game', fr: 'Jeu suivant', es: 'Siguiente juego', ar: 'اللعبة التالية' },
    'Previous Game': { en: 'Previous Game', fr: 'Jeu précédent', es: 'Juego anterior', ar: 'اللعبة السابقة' },
    'Autoplay On': { en: 'Autoplay On', fr: 'Lecture auto activée', es: 'Autoactivado', ar: 'التشغيل التلقائي مفعّل' },
    'Autoplay Paused': { en: 'Autoplay Paused', fr: 'Lecture auto en pause', es: 'Autopausa', ar: 'التشغيل التلقائي متوقف' },
    'Explore All Titles': { en: 'Explore All Titles', fr: 'Explorer tous les titres', es: 'Explorar todos los títulos', ar: 'تصفح كافة الألعاب' },
    'View in Spotlight': { en: 'View in Spotlight', fr: 'Voir en vedette', es: 'Ver en portada', ar: 'عرض في الواجهة' },
    'View in IMDB': { en: 'View in IMDB', fr: 'Voir sur IMDB', es: 'Ver en IMDB', ar: 'عرض في IMDB' },
    'Watch Now': { en: 'Watch Now', fr: 'Regarder maintenant', es: 'Ver ahora', ar: 'شاهد الآن' },
    'Now Playing': { en: 'Now Playing', fr: 'En cours de lecture', es: 'Reproduciendo ahora', ar: 'يعرض الآن' },
    'All intel loaded': { en: 'All intel loaded', fr: 'Tous les commentaires chargés', es: 'Todos los comentarios cargados', ar: 'تم تحميل كافة التعليقات' },
    'intel entry': { en: 'comment', fr: 'commentaire', es: 'comentario', ar: 'تعليق' },
    'intel entries': { en: 'comments', fr: 'commentaires', es: 'comentarios', ar: 'تعليقات' },
    'End of Intel': { en: 'End of Intel', fr: 'Fin des commentaires', es: 'Fin de comentarios', ar: 'نهاية التعليقات' },
    'Helpful': { en: 'Helpful', fr: 'Utile', es: 'Útil', ar: 'مفيد' },
    'Love': { en: 'Love', fr: 'J\'adore', es: 'Me encanta', ar: 'إعجاب' },
    'Wolf Intel Dispatch': { en: 'Wolf Intel Dispatch', fr: 'Transmission Wolf Intel', es: 'Transmisión Wolf Intel', ar: 'محطة برقيات الذئب' },
    'Got a working fix, crack update, or tip?': { en: 'Got a working fix, crack update, or tip?', fr: 'Un correctif, un conseil ou une astuce ?', es: '¿Tienes una solución o consejo?', ar: 'هل لديك حل تقني، كراك أو معلومة؟' },
    'Share intel above': { en: 'Share intel above', fr: 'Partagez en haut', es: 'Comparte arriba', ar: 'شارك برأيك في الأعلى' },
    'Back to Top': { en: 'Back to Top', fr: 'Haut de page', es: 'Volver arriba', ar: 'إلى الأعلى' },
    'Status: Synchronized': { en: 'Live Archive', fr: 'Archive en direct', es: 'Archivo en vivo', ar: 'أرشيف مباشر' },

    'Official Partners': { en: 'Official Partners', fr: 'Partenaires Officiels', es: 'Socios Oficiales', ar: 'الشركاء الرسميون' },
    'Verified Ecosystem & Trusted Sources': { en: 'Verified Ecosystem & Trusted Sources', fr: 'Écosystème vérifié & Sources de confiance', es: 'Ecosistema verificado y fuentes de confianza', ar: 'المنظومة المعتمدة ومصادر التوزيع الموثوقة' },
    'Access verified repacks, direct cloud archives, developer suites, and clean torrent indexes.': { en: 'Access verified repacks, direct cloud archives, developer suites, and clean torrent indexes.', fr: 'Accédez à des repacks vérifiés, des archives cloud directes, des suites de développement et des index torrents propres.', es: 'Accede a repacks verificados, archivos directos en la nube, suites de desarrollo e índices de torrents limpios.', ar: 'وصول مباشر إلى حزم الألعاب المعتمدة، السيرفرات السحابية السريعة، حزم البرمجيات وأدوات التطوير وفهارس التورنت النظيفة.' },
    'All Partners': { en: 'All Partners', fr: 'Tous les Partenaires', es: 'Todos los Socios', ar: 'جميع الشركاء' },
    'Search partners...': { en: 'Search partners...', fr: 'Rechercher un partenaire...', es: 'Buscar socios...', ar: 'ابحث عن الشركاء...' },
    'Active Partners': { en: 'Active Partners', fr: 'Partenaires Actifs', es: 'Socios Activos', ar: 'شركاء نشطون' },
    'Network Status: Operational': { en: 'Network Status: Operational', fr: 'État du réseau : Opérationnel', es: 'Estado de red: Operativo', ar: 'حالة الشبكة: نشطة ومفحوصة' },
    'Explore Ecosystem': { en: 'Explore Ecosystem', fr: 'Explorer l\'écosystème', es: 'Explorar Ecosistema', ar: 'استكشف المنظومة' },
    'Verified Source': { en: 'Verified Source', fr: 'Source Vérifiée', es: 'Fuente Verificada', ar: 'مصدر معتمد' },
    'Instant Play': { en: 'Instant Play', fr: 'Jeu Instantané', es: 'Juego Directo', ar: 'تشغيل فوري' },
    'Fast Mirror': { en: 'Fast Mirror', fr: 'Miroir Rapide', es: 'Servidor Rápido', ar: 'سيرفر سريع' },
    'Tool Suite': { en: 'Tool Suite', fr: 'Suite d\'Outils', es: 'Suite de Herramientas', ar: 'حزمة أدوات' },
    'P2P Network': { en: 'P2P Network', fr: 'Réseau P2P', es: 'Red P2P', ar: 'شبكة P2P' },
    'Verified Hash': { en: 'Verified Hash', fr: 'Hash Vérifié', es: 'Hash Verificado', ar: 'فحص آمن' },
    'Cinema Encodes': { en: 'Cinema Encodes', fr: 'Encodages Cinéma', es: 'Codificación HD', ar: 'ترميز سينمائي' },
    'Creator Suite': { en: 'Creator Suite', fr: 'Suite Créateur', es: 'Suite Creativa', ar: 'حزمة المبدعين' },
    'Direct Download': { en: 'Direct Download', fr: 'Téléchargement Direct', es: 'Descarga Directa', ar: 'تحميل مباشر' },
    'Essential Soft': { en: 'Essential Soft', fr: 'Logiciels Essentiels', es: 'Software Esencial', ar: 'برامج أساسية' },
    'Auto-scrolling ticker active': { en: 'Auto-scrolling ticker active', fr: 'Défilement automatique actif', es: 'Animación automática activa', ar: 'شريط التمرير التلقائي نشط' },
    'Pause on hover': { en: 'Pause on hover', fr: 'Pause au survol', es: 'Pausar al pasar el cursor', ar: 'توقف مؤقت عند التمرير' },
    'Explore Partner Directory': { en: 'Explore Partner Directory', fr: 'Explorer l\'annuaire des partenaires', es: 'Explorar directorio de socios', ar: 'استعراض دليل الشركاء' },
    'Hide Partner Directory': { en: 'Hide Partner Directory', fr: 'Masquer l\'annuaire des partenaires', es: 'Ocultar directorio de socios', ar: 'إخفاء دليل الشركاء' },
    'Show Cards': { en: 'Show Partner Cards', fr: 'Afficher les fiches partenaires', es: 'Mostrar tarjetas de socios', ar: 'إظهار بطاقات الشركاء' },
    'Hide Cards': { en: 'Hide Partner Cards', fr: 'Masquer les fiches partenaires', es: 'Ocultar tarjetas de socios', ar: 'إخفاء بطاقات الشركاء' },
    'Verified Sources': { en: 'Verified Sources', fr: 'Sources vérifiées', es: 'Fuentes verificadas', ar: 'مصادر معتمدة' },
    'Click to expand grid & filter categories': { en: 'Click to expand grid & filter categories', fr: 'Cliquer pour afficher la grille et filtrer', es: 'Haz clic para ver la cuadrícula y filtrar', ar: 'انقر لعرض البطاقات وتصفية الفئات' },
    'Click to collapse partner cards': { en: 'Click to collapse partner cards', fr: 'Cliquer pour masquer les fiches partenaires', es: 'Haz clic para ocultar las tarjetas de socios', ar: 'انقر لإخفاء بطاقات الشركاء' },

    'Join Our': { en: 'Join Our', fr: 'Rejoignez notre', es: 'Únete a nuestra', ar: 'انضم إلى' },

    'Why waste hours searching when we’ve already done it for you? We handpicked some of the best and most popular games from the best game studios, so you can skip the searching and get straight to playing. 🎮😎': { en: 'Why waste hours searching when we’ve already done it for you? We handpicked some of the best and most popular games from the best game studios, so you can skip the searching and get straight to playing. 🎮😎', fr: 'Pourquoi perdre des heures à chercher quand nous l\'avons déjà fait pour vous ? Nous avons sélectionné quelques-uns des meilleurs jeux des meilleurs studios, pour que vous puissiez passer la recherche et jouer directement. 🎮😎', es: '¿Por qué perder horas buscando cuando ya lo hemos hecho por ti? Seleccionamos algunos de los mejores y más populares juegos de los mejores estudios de juegos, para que puedas saltarte la búsqueda y jugar de inmediato. 🎮😎', ar: 'لماذا تضيع ساعات في البحث بينما قمنا بذلك نيابة عنك؟ لقد اخترنا بعضًا من أفضل الألعاب وأكثرها شعبية من أفضل استوديوهات الألعاب، حتى تتمكن من تخطي البحث والبدء في اللعب مباشرة. 🎮😎' },

    'We brought the best games from the best studios.': { en: 'We brought the best games from the best studios.', fr: 'Nous avons rassemblé les meilleurs jeux des meilleurs studios.', es: 'Trajimos los mejores juegos de los mejores estudios.', ar: 'جلبنا أفضل الألعاب من أفضل الاستوديوهات.' },

    'Your Free Time Called.': { en: 'Your Free Time Called.', fr: 'Votre temps libre a appelé.', es: 'Tu tiempo libre llamó.', ar: 'وقت فراغك يناديك.' },

    'Most popular repacks': { en: 'Most popular repacks', fr: 'Repacks les plus populaires', es: 'Repacks más populares', ar: 'أشهر الريباك' },

    'he use Ads': { en: 'he use Ads', fr: 'il utilise des pubs', es: 'usa anuncios', ar: 'يستخدم إعلانات' },

    'Our goal is simple: bring the best games together in one place, so you can spend less time searching and more time playing.': { en: 'Our goal is simple: bring the best games together in one place, so you can spend less time searching and more time playing.', fr: 'Notre objectif est simple : rassembler les meilleurs jeux au même endroit, pour que vous passiez moins de temps à chercher et plus de temps à jouer.', es: 'Nuestro objetivo es simple: reunir los mejores juegos en un solo lugar, para que pases menos tiempo buscando y más tiempo jugando.', ar: 'هدفنا بسيط: جمع أفضل الألعاب في مكان واحد، لتتمكن من قضاء وقت أقل في البحث ومزيد من الوقت في اللعب.' },

    'We focus on games from trusted sources, with no annoying ads and no viruses. We’re also gamers ourselves, and we created SecretArea because we used to spend too much time searching for good games instead of actually playing them.': { en: 'We focus on games from trusted sources, with no annoying ads and no viruses. We’re also gamers ourselves, and we created SecretArea because we used to spend too much time searching for good games instead of actually playing them.', fr: 'Nous nous concentrons sur les jeux provenant de sources fiables, sans publicités ennuyeuses et sans virus. Nous sommes aussi des joueurs, et nous avons créé SecretArea car nous passions trop de temps à chercher de bons jeux au lieu d\'y jouer.', es: 'Nos enfocamos en juegos de fuentes confiables, sin anuncios molestos y sin virus. También somos jugadores y creamos SecretArea porque solíamos pasar demasiado tiempo buscando buenos juegos en lugar de jugarlos.', ar: 'نحن نركز على الألعاب من مصادر موثوقة، بدون إعلانات مزعجة وبدون فيروسات. نحن أيضًا لاعبون، وقد أنشأنا SecretArea لأننا كنا نقضي الكثير من الوقت في البحث عن ألعاب جيدة بدلاً من لعبها بالفعل.' },

    'SecretArea is all about bringing together the best and most popular games in one place — not every game, but only the ones that are worth your time and are actually good.': { en: 'SecretArea is all about bringing together the best and most popular games in one place — not every game, but only the ones that are worth your time and are actually good.', fr: 'SecretArea consiste à rassembler les meilleurs jeux et les plus populaires au même endroit — pas tous les jeux, seulement ceux qui valent votre temps et sont vraiment bons.', es: 'SecretArea se trata de reunir los mejores y más populares juegos en un solo lugar: no todos los juegos, solo los que valen tu tiempo y son realmente buenos.', ar: 'تهدف SecretArea إلى جمع أفضل الألعاب وأكثرها شعبية في مكان واحد — ليس كل لعبة، بل فقط الألعاب التي تستحق وقتك وتكون جيدة بالفعل.' },

    'The idea behind': { en: 'The idea behind', fr: 'L\'idée derrière', es: 'La idea detrás de', ar: 'الفكرة وراء' },

    "What's SecretArea?": { en: 'What\'s SecretArea?', fr: 'Qu\'est-ce que SecretArea ?', es: '¿Qué es SecretArea?', ar: 'ما هي SecretArea؟' },

    'Help us maintain the servers and continue delivering premium content. Every contribution makes a huge difference.': { en: 'Help us maintain the servers and continue delivering premium content. Every contribution makes a huge difference.', fr: 'Aidez-nous à maintenir les serveurs et à continuer de fournir du contenu premium. Chaque contribution fait une énorme différence.', es: 'Ayúdanos a mantener los servidores y continuar entregando contenido premium. Cada contribución hace una gran diferencia.', ar: 'ساعدنا في الحفاظ على الخوادم ومواصلة تقديم محتوى متميز. كل مساهمة تحدث فرقًا كبيرًا.' },

    'Alive': { en: 'Alive', fr: 'En vie', es: 'Vivos', ar: 'على قيد الحياة' },

    'Keep Us': { en: 'Keep Us', fr: 'Gardez-nous', es: 'Mantennos', ar: 'أبقنا' },

    'Support The Community': { en: 'Support The Community', fr: 'Soutenez la communauté', es: 'Apoya a la comunidad', ar: 'ادعم المجتمع' },

    'Join Our Community': { en: 'Join Our Community', fr: 'Rejoignez notre communauté', es: 'Únete a nuestra comunidad', ar: 'انضم إلى مجتمعنا' },
    'Connect with us on Discord and Telegram for the latest updates and exclusive drops.': { en: 'Connect with us on Discord and Telegram for the latest updates and exclusive drops.', fr: 'Connectez-vous avec nous sur Discord et Telegram pour les dernières mises à jour et des cadeaux exclusifs.', es: 'Conéctate con nosotros en Discord y Telegram para obtener las últimas actualizaciones y entregas exclusivas.', ar: 'تواصل معنا على ديسكورد وتيليجرام للحصول على أحدث التحديثات والحصريات.' },
    'Discord': { en: 'Discord', fr: 'Discord', es: 'Discord', ar: 'ديسكورد' },
    'Telegram': { en: 'Telegram', fr: 'Telegram', es: 'Telegram', ar: 'تيليجرام' },
    'Unlock Exclusive': { en: 'Unlock Exclusive', fr: 'Débloquez des exclusivités', es: 'Desbloquea exclusivas', ar: 'افتح حصريًا' },
    'Rewards': { en: 'Rewards', fr: 'Récompenses', es: 'Recompensas', ar: 'المكافآت' },
    'Get access to premium mastergifts and free accounts. Elevate your gaming experience with our exclusive collection.': { en: 'Get access to premium mastergifts and free accounts. Elevate your gaming experience with our exclusive collection.', fr: 'Accédez à des mastergifts premium et des comptes gratuits. Améliorez votre expérience de jeu avec notre collection exclusive.', es: 'Obtén acceso a mastergifts premium y cuentas gratuitas. Eleva tu experiencia de juego con nuestra colección exclusiva.', ar: 'احصل على وصول إلى هدايا مميزة وحسابات مجانية. ارتقِ بتجربة اللعب الخاصة بك مع مجموعتنا الحصرية.' },
    'Mastergift': { en: 'Mastergift', fr: 'Mastergift', es: 'Mastergift', ar: 'هدية الماستر' },
    'Your system comfortably meets all requirements. Experience optimal gameplay with high frame rates.': { en: 'Your system comfortably meets all requirements. Experience optimal gameplay with high frame rates.', fr: 'Votre système répond confortablement à toutes les exigences. Profitez d\'un jeu optimal avec des fréquences d\'images élevées.', es: 'Tu sistema cumple cómodamente con todos los requisitos. Experimenta un juego óptimo con altas tasas de cuadros.', ar: 'يلبي نظامك جميع المتطلبات بشكل مريح. جرب اللعب الأمثل مع معدلات إطارات عالية.' },
    'Your system comfortably meets most requirements. You should be able to play at high settings with stable performance.': { en: 'Your system comfortably meets most requirements. You should be able to play at high settings with stable performance.', fr: 'Votre système répond confortablement à la plupart des exigences. Vous devriez pouvoir jouer avec des paramètres élevés avec des performances stables.', es: 'Tu sistema cumple cómodamente con la mayoría de los requisitos. Deberías poder jugar con ajustes altos con un rendimiento estable.', ar: 'يلبي نظامك معظم المتطلبات بشكل مريح. يجب أن تكون قادرًا على اللعب بإعدادات عالية مع أداء مستقر.' },
    'Your system falls below the recommended requirements. You may experience performance issues, and an upgrade is recommended.': { en: 'Your system falls below the recommended requirements. You may experience performance issues, and an upgrade is recommended.', fr: 'Votre système est en dessous des exigences recommandées. Vous pouvez rencontrer des problèmes de performances et une mise à niveau est recommandée.', es: 'Tu sistema está por debajo de los requisitos recomendados. Puedes experimentar problemas de rendimiento y se recomienda una actualización.', ar: 'نظامك أقل من المتطلبات الموصى بها. قد تواجه مشكلات في الأداء، ويوصى بالترقية.' },
    'EXCELLENT': { en: 'EXCELLENT', fr: 'EXCELLENT', es: 'EXCELENTE', ar: 'ممتاز' },
    'GOOD': { en: 'GOOD', fr: 'BON', es: 'BUENO', ar: 'جيد' },
    'POOR': { en: 'POOR', fr: 'FAIBLE', es: 'POBRE', ar: 'ضعيف' },
    'Graphics Card': { en: 'Graphics Card', fr: 'Carte graphique', es: 'Tarjeta gráfica', ar: 'بطاقة الرسومات' },
    'Processor': { en: 'Processor', fr: 'Processeur', es: 'Procesador', ar: 'المعالج' },
    'Memory': { en: 'Memory', fr: 'Mémoire', es: 'Memoria', ar: 'الذاكرة' },
    'Storage': { en: 'Storage', fr: 'Stockage', es: 'Almacenamiento', ar: 'التخزين' },
    'Can I Run It?': { en: 'Can I Run It?', fr: 'Puis-je le faire tourner ?', es: '¿Puedo ejecutarlo?', ar: 'هل يمكنني تشغيلها؟' },
    'Add your GPU, CPU, and RAM to get a compatibility score': { en: 'Add your GPU, CPU, and RAM to get a compatibility score', fr: 'Ajoutez votre GPU, CPU et RAM pour obtenir un score de compatibilité', es: 'Añade tu GPU, CPU y RAM para obtener una puntuación de compatibilidad', ar: 'أضف بطاقة الرسومات والمعالج والذاكرة للحصول على نتيجة التوافق' },
    'View hardware analysis': { en: 'View hardware analysis', fr: 'Voir l\'analyse matérielle', es: 'Ver análisis de hardware', ar: 'عرض تحليل الأجهزة' },
    'System requirements are based on the global filter': { en: 'System requirements are based on the global filter', fr: 'Les exigences du système sont basées sur le filtre global', es: 'Los requisitos del sistema se basan en el filtro global', ar: 'تعتمد متطلبات النظام على الفلتر العالمي' },
    'PASSES': { en: 'PASSES', fr: 'RÉUSSIT', es: 'PASA', ar: 'يجتاز' },
    'FAILS': { en: 'FAILS', fr: 'ÉCHOUE', es: 'FALLA', ar: 'يفشل' },
    'savegame': { en: 'savegame', fr: 'Sauvegarde', es: 'Guardado', ar: 'حفظ اللعبة' },
    'Everything is fine! 🎉': { en: 'Everything is fine! 🎉', fr: 'Tout va bien ! 🎉', es: '¡Todo está bien! 🎉', ar: 'كل شيء على ما يرام! 🎉' },
    'Now you can have it thanks for respect SecretArea Guidelines and instructions, all this for you. 🥳': { en: 'Now you can have it thanks for respect SecretArea Guidelines and instructions, all this for you. 🥳', fr: 'Maintenant, vous pouvez l\'avoir grâce au respect des directives et instructions de SecretArea, tout ça pour vous. 🥳', es: 'Ahora puedes tenerlo gracias por respetar las directrices e instrucciones de SecretArea, todo esto para ti. 🥳', ar: 'الآن يمكنك الحصول عليه بفضل احترام إرشادات وتعليمات SecretArea، كل هذا من أجلك. 🥳' },
    'Now you can have it thanks for respect N E X A 1337 Guidelines and instructions, all this for you. 🥳': { en: 'Now you can have it thanks for respect SecretArea Guidelines and instructions, all this for you. 🥳', fr: 'Maintenant, vous pouvez l\'avoir grâce au respect des directives et instructions de SecretArea, tout ça pour vous. 🥳', es: 'Ahora puedes tenerlo gracias por respetar las directrices e instrucciones de SecretArea, todo esto para ti. 🥳', ar: 'الآن يمكنك الحصول عليه بفضل احترام إرشادات وتعليمات SecretArea، كل هذا من أجلك. 🥳' },
    'Get Files ⚡': { en: 'Get Files ⚡', fr: 'Obtenir les fichiers ⚡', es: 'Obtener archivos ⚡', ar: 'احصل على الملفات ⚡' },
    'Watch Trailer': { en: 'Watch Trailer', fr: 'Regarder la bande-annonce', es: 'Ver el tráiler', ar: 'شاهد المقطع الدعائي' },
    'RATE & REVIEW': { en: 'RATE & REVIEW', fr: 'ÉVALUER ET NOTER', es: 'CALIFICAR Y RESEÑAR', ar: 'التقييم والمراجعة' },
    'reviews': { en: 'reviews', fr: 'avis', es: 'reseñas', ar: 'مراجعات' },
    'Repacker': { en: 'Repacker', fr: 'Repacker', es: 'Repacker', ar: 'معيد الحزم' },
    'Report': { en: 'Report', fr: 'Signaler', es: 'Reportar', ar: 'إبلاغ' },
    'Share Link': { en: 'Share Link', fr: 'Partager le lien', es: 'Compartir enlace', ar: 'مشاركة الرابط' },
    'Release Group': { en: 'Release Group', fr: 'Groupe de publication', es: 'Grupo de lanzamiento', ar: 'مجموعة الإصدار' },
    'Released': { en: 'Released', fr: 'Sorti le', es: 'Publicado', ar: 'تاريخ الإصدار' },
    'Game Studio': { en: 'Game Studio', fr: 'Studio de jeu', es: 'Estudio de juegos', ar: 'استوديو اللعبة' },
    'Dev Studio': { en: 'Dev Studio', fr: 'Studio de développement', es: 'Estudio de desarrollo', ar: 'استوديو التطوير' },
    'Developer': { en: 'Developer', fr: 'Développeur', es: 'Desarrollador', ar: 'المطور' },
    'Genres': { en: 'Genres', fr: 'Genres', es: 'Géneros', ar: 'الأنواع' },
    'Get it on SteamDB': { en: 'Get it on SteamDB', fr: 'Obtenez-le sur SteamDB', es: 'Consíguelo en SteamDB', ar: 'احصل عليه على SteamDB' },
    'Get it on Playstation': { en: 'Get it on Playstation', fr: 'Obtenez-le sur PlayStation', es: 'Consíguelo en PlayStation', ar: 'احصل عليه على PlayStation' },
    'PS5 Direct Packages': { en: 'PS5 Direct Packages', fr: 'Paquets Directs PS5', es: 'Paquetes Directos PS5', ar: 'حزم PS5 المباشرة' },
    '(choose just one or read button note)': { en: '(choose just one or read button note)', fr: '(choisissez-en un seul ou lisez la note du bouton)', es: '(elige solo uno o lee la nota del botón)', ar: '(اختر واحداً فقط أو اقرأ ملاحظة الزر)' },
    'Game Features': { en: 'Game Features', fr: 'Caractéristiques du jeu', es: 'Características del juego', ar: 'مميزات اللعبة' },
    'Game Screenshots Gallery': { en: 'Game Screenshots Gallery', fr: 'Galerie de captures d\'écran', es: 'Galería de capturas de pantalla', ar: 'معرض صور اللعبة' },
    'Minimum specifications needed': { en: 'Minimum specifications needed', fr: 'Spécifications minimales requises', es: 'Especificaciones mínimas requeridas', ar: 'الحد الأدنى من المواصفات المطلوبة' },
    'REQUIRES A 64-BIT PROCESSOR AND OPERATING SYSTEM': { en: 'REQUIRES A 64-BIT PROCESSOR AND OPERATING SYSTEM', fr: 'NÉCESSITE UN PROCESSEUR ET UN SYSTÈME D\'EXPLOITATION 64 BITS', es: 'REQUIERE UN PROCESADOR Y SISTEMA OPERATIVO DE 64 BITS', ar: 'يتطلب معالج ونظام تشغيل 64-بت' },
    'Follow these steps to safely install and set up your Games and Apps.': { en: 'Follow these steps to safely install and set up your Games and Apps.', fr: 'Suivez ces étapes pour installer et configurer vos jeux et applications en toute sécurité.', es: 'Sigue estos pasos para instalar y configurar tus juegos y aplicaciones de forma segura.', ar: 'اتبع هذه الخطوات لتثبيت وإعداد ألعابك وتطبيقاتك بأمان.' },
    'Wait a minute! 🛑': { en: 'Wait a minute! 🛑', fr: 'Attendez une minute ! 🛑', es: '¡Espera un minuto! 🛑', ar: 'انتظر دقيقة! 🛑' },
    'YES, I HAVE IT 🚀': { en: 'YES, I HAVE IT 🚀', fr: 'OUI, JE L\'AI 🚀', es: 'SÍ, LO TENGO 🚀', ar: 'نعم، لدي البرنامج 🚀' },
    'Not Yet 😅': { en: 'Not Yet 😅', fr: 'Pas encore 😅', es: 'Aún no 😅', ar: 'ليس بعد 😅' },
    'To use this method, you need <strong className="text-blue-600 dark:text-blue-400">qBittorrent</strong> to download uTorrent files without problems. Do you already have it installed? 🤔': { en: 'To use this method, you need <strong className="text-blue-600 dark:text-blue-400">qBittorrent</strong> to download uTorrent files without problems. Do you already have it installed? 🤔', fr: 'Pour utiliser cette méthode, vous avez besoin de <strong className="text-blue-600 dark:text-blue-400">qBittorrent</strong> pour télécharger les fichiers uTorrent sans problème. L\'avez-vous déjà installé ? 🤔', es: 'Para usar este método, necesitas <strong className="text-blue-600 dark:text-blue-400">qBittorrent</strong> para descargar archivos uTorrent sin problemas. ¿Ya lo tienes instalado? 🤔', ar: 'لاستخدام هذه الطريقة، تحتاج إلى <strong className="text-blue-600 dark:text-blue-400">qBittorrent</strong> لتنزيل ملفات uTorrent بدون مشافل. هل قمت بتثبيته بالفعل؟ 🤔' },
    'Operating System': { en: 'Operating System', fr: 'Système d\'exploitation', es: 'Sistema operativo', ar: 'نظام التشغيل' },
    'RAM (GB)': { en: 'RAM (GB)', fr: 'RAM (Go)', es: 'RAM (GB)', ar: 'ذاكرة الوصول العشوائي (جيجابايت)' },
    'Processor (CPU)': { en: 'Processor (CPU)', fr: 'Processeur (CPU)', es: 'Procesador (CPU)', ar: 'المعالج (CPU)' },
    'Graphics (GPU)': { en: 'Graphics (GPU)', fr: 'Graphiques (GPU)', es: 'Gráficos (GPU)', ar: 'بطاقة الرسومات (GPU)' },
    'You can use ': { en: 'You can use ', fr: 'Vous pouvez utiliser ', es: 'Puedes usar ', ar: 'يمكنك استخدام ' },
    ' or another wallet to exchange and send.': { en: ' or another wallet to exchange and send.', fr: ' ou un autre portefeuille pour échanger et envoyer.', es: ' u otra billetera para intercambiar y enviar.', ar: ' أو محفظة أخرى للتبادل والإرسال.' },
    'What are Hypervisor Cracks?': { en: 'What are Hypervisor Cracks?', fr: 'Qu\'est-ce que les cracks d\'hyperviseur ?', es: '¿Qué son los cracks de hipervisor?', ar: 'ما هي شروخ الهايبرفايزر؟' },
    'Windows virtualization-based security components': { en: 'Windows virtualization-based security components', fr: 'Composants de sécurité basés sur la virtualisation de Windows', es: 'Componentes de seguridad basados en virtualización de Windows', ar: 'مكونات الأمان المستندة إلى المحاكاة الافتراضية في ويندوز' },
    'I want to play that new Denuvo-protected game, is it safe to disable all this and use a hypervisor crack?': { en: 'I want to play that new Denuvo-protected game, is it safe to disable all this and use a hypervisor crack?', fr: 'Je veux jouer à ce nouveau jeu protégé par Denuvo, est-il sûr de désactiver tout cela et d\'utiliser un crack d\'hyperviseur ?', es: 'Quiero jugar a ese nuevo juego protegido por Denuvo, ¿es seguro desactivar todo esto y usar un crack de hipervisor?', ar: 'أريد أن ألعب تلك اللعبة الجديدة المحمية بواسطة Denuvo، هل من الآمن تعطيل كل هذا واستخدام شرخ هايبرفايزر؟' },
    'What’s inside those cracks?': { en: 'What’s inside those cracks?', fr: 'Qu\'y a-t-il à l\'intérieur de ces cracks ?', es: '¿Qué hay dentro de esos cracks?', ar: 'ماذا يوجد داخل تلك الشروخ؟' },
    'Pre-requirements': { en: 'Pre-requirements', fr: 'Pré-requis', es: 'Requisitos previos', ar: 'المتطلبات الأساسية' },
    'Do I need to disable Secure Boot or use EfiGuard?': { en: 'Do I need to disable Secure Boot or use EfiGuard?', fr: 'Dois-je désactiver le Secure Boot ou utiliser EfiGuard ?', es: '¿Necesito desactivar Secure Boot o usar EfiGuard?', ar: 'هل أحتاج إلى تعطيل الإقلاع الآمن أو استخدام EfiGuard؟' },
    'SecretArea Says': { en: 'SecretArea Says', fr: 'SecretArea dit', es: 'SecretArea dice', ar: 'يقول SecretArea' },
    'N E X A 1337 Says': { en: 'SecretArea Says', fr: 'SecretArea dit', es: 'SecretArea dice', ar: 'يقول SecretArea' },
    'Arabic DLC': { en: 'Arabic DLC', fr: 'DLC Arabe', es: 'DLC Árabe', ar: 'التعريب - Arabic DLC' },
    'MODs': { en: 'MODs', fr: 'MODs', es: 'MODs', ar: 'المودات - MODs' },
    'Package': { en: 'Package', fr: 'Paquet', es: 'Paquete', ar: 'حزمة' },
    'Direct Link': { en: 'Direct Link', fr: 'Lien direct', es: 'Enlace directo', ar: 'رابط مباشر' },
    'Recommendation': { en: 'Recommendation', fr: 'Recommandation', es: 'Recomendación', ar: 'توصية' },
    'Game Files': { en: 'Game Files', fr: 'Fichiers du jeu', es: 'Archivos del juego', ar: 'ملفات اللعبة' },
    'Full project': { en: 'Full project', fr: 'Projet complet', es: 'Proyecto completo', ar: 'المشروع الكامل' },
    'Master File Magnet': { en: 'Master File Magnet', fr: 'Fichier Magnet Principal', es: 'Archivo Magnet Principal', ar: 'ملف ماجنت رئيسي' },
    'Check database stats and info': { en: 'Check database stats and info', fr: 'Vérifier les statistiques et les infos de la base de données', es: 'Revisar estadísticas e información de la base de datos', ar: 'تحقق من إحصائيات ومعلومات قاعدة البيانات' },
    'Please review these important details before installation': { en: 'Please review these important details before installation', fr: 'Veuillez vérifier ces détails importants avant l\'installation', es: 'Por favor revisa estos detalles importantes antes de la instalación', ar: 'يرجى مراجعة هذه التفاصيل المهمة قبل التثبيت' },
    'Can your PC run this game?': { en: 'Can your PC run this game?', fr: 'Votre PC peut-il faire tourner ce jeu ?', es: '¿Puede tu PC ejecutar este juego?', ar: 'هل يمكن لجهازك تشغيل هذه اللعبة؟' },
    'Requires a 64-bit': { en: 'Requires a 64-bit', fr: 'Nécessite un 64 bits', es: 'Requiere 64 bits', ar: 'يتطلب 64-بت' },
    'Watch trailer': { en: 'Watch trailer', fr: 'Regarder la bande-annonce', es: 'Ver el tráiler', ar: 'شاهد المقطع الدعائي' },
    "View Details": { "en": "View Details", "fr": "Voir les détails", "es": "Ver detalles", "ar": "عرض التفاصيل" },

    'GAME OF THE DAY': {'en':'GAME OF THE DAY','fr':'JEU DU JOUR','es':'JUEGO DEL DÍA','ar':'لعبة اليوم'},
    'DOWNLOADS': {'en':'DOWNLOADS','fr':'TÉLÉCHARGEMENTS','es':'DESCARGAS','ar':'التحميلات'},
    'LIKES': {'en':'LIKES','fr':'AIMENT','es':'ME GUSTA','ar':'الإعجابات'},
    'Like': { en: 'Like', fr: 'Aimer', es: 'Me gusta', ar: 'إعجاب' },
    'size': {'en':'size','fr':'taille','es':'tamaño','ar':'الحجم'},
    'views': {'en':'views','fr':'vues','es':'vistas','ar':'المشاهدات'},
    'score': {'en':'score','fr':'score','es':'puntuación','ar':'التقييم'},
    'Trailer': {'en':'Trailer','fr':'Bande-annonce','es':'Tráiler','ar':'العرض الدعائي'},

    'Dark Mode': { en: 'Dark Mode', fr: 'Mode Sombre', es: 'Modo Oscuro', ar: 'الوضع المظلم' },
    'Light Mode': { en: 'Light Mode', fr: 'Mode Clair', es: 'Modo Claro', ar: 'الوضع الفاتح' },
    'Logout': { en: 'Logout', fr: 'Déconnexion', es: 'Cerrar sesión', ar: 'تسجيل الخروج' },
    'My profile': { en: 'My profile', fr: 'Mon profil', es: 'Mi perfil', ar: 'ملفي الشخصي' },

    'Access': { en: 'Access', fr: 'Accès', es: 'Acceso', ar: 'مستوى الوصول' },
    'Space': { en: 'Space', fr: 'Espace', es: 'Espacio', ar: 'الشخصية' },
    'E-Wallet': { en: 'E-Wallet', fr: 'Portefeuille', es: 'Billetera', ar: 'المحفظة الإلكترونية' },
    'Mind': { en: 'Mind', fr: 'Esprit', es: 'Mente', ar: 'العقل والتخطيط' },
    'Admin Verified': { en: 'Admin Verified', fr: 'Admin Vérifié', es: 'Admin Verificado', ar: 'مسؤول معتمد' },
    'Public Visitor': { en: 'Public Visitor', fr: 'Visiteur Public', es: 'Visitante Público', ar: 'زائر عام' },
    'Admin Login': { en: 'Admin Login', fr: 'Connexion Admin', es: 'Acceso Admin', ar: 'تسجيل دخول الإدارة' },
    'Lock / Sign Out': { en: 'Lock / Sign Out', fr: 'Verrouiller / Déconnexion', es: 'Bloquear / Salir', ar: 'قفل / تسجيل الخروج' },
    'SecretTitle1': { en: 'Secret', fr: 'Secret', es: 'Secreta', ar: 'المنطقة' },
    'SecretTitle2': { en: 'Area', fr: 'Zone', es: 'Área', ar: 'السرية' },
    'NODES ACTIVE': { en: 'NODES ACTIVE', fr: 'NŒUDS ACTIFS', es: 'NODOS ACTIVOS', ar: 'عقدة نشطة' },
    'ANALYZING CONNECTION...': { en: 'ANALYZING CONNECTION...', fr: 'ANALYSE DE LA CONNEXION...', es: 'ANALIZANDO CONEXIÓN...', ar: 'جاري تحليل الاتصال...' },
    'CONNECTION UNSTABLE': { en: 'CONNECTION UNSTABLE', fr: 'CONNEXION INSTABLE', es: 'CONEXIÓN INESTABLE', ar: 'اتصال غير مستقر' },
    'SECURE CONNECTION ESTABLISHED': { en: 'SECURE CONNECTION ESTABLISHED', fr: 'CONNEXION SÉCURISÉE ÉTABLIE', es: 'CONEXIÓN SEGURA ESTABLECIDA', ar: 'تم إنشاء اتصال آمن' },
    'ANALYZING': { en: 'ANALYZING', fr: 'ANALYSE', es: 'ANALIZANDO', ar: 'تحليل' },
    'UNSTABLE': { en: 'UNSTABLE', fr: 'INSTABLE', es: 'INESTABLE', ar: 'غير مستقر' },
    'SECURE': { en: 'SECURE', fr: 'SÉCURISÉ', es: 'SEGURO', ar: 'آمن' },
    'GUEST MODE': { en: 'GUEST MODE', fr: 'MODE INVITÉ', es: 'MODO INVITADO', ar: 'وضع الضيف' },

    'Sponsored': { en: 'Sponsored', fr: 'Sponsorisé', es: 'Patrocinado', ar: 'إعلان ممول' },

    'Backup Server': { en: 'Backup Server', fr: 'Serveur de secours', es: 'Servidor de respaldo', ar: 'سيرفر احتياطي' },
    'FuckingFast (REALLY Fucking Fast 🙂) - Link': { en: 'FuckingFast (REALLY Fucking Fast 🙂) - Link', fr: 'FuckingFast (VRAIMENT très rapide 🙂) - Lien', es: 'FuckingFast (REALMENTE muy rápido 🙂) - Enlace', ar: 'FuckingFast (سريع جداً 🙂) - رابط' },
    'Mirror Link': { en: 'Mirror Link', fr: 'Lien miroir', es: 'Enlace espejo', ar: 'رابط بديل' },

    'ThirdPartyDisclaimer': { en: 'This game requires an external launcher or account verification (EA Account). As this game also has Denuvo, it might be impossible to play in any case.', fr: 'Ce jeu nécessite un lanceur externe ou une vérification de compte (Compte EA). Comme ce jeu a aussi Denuvo, il pourrait être impossible d\'y jouer dans tous les cas.', es: 'Este juego requiere un lanzador externo o verificación de cuenta (Cuenta EA). Como este juego también tiene Denuvo, podría ser imposible jugarlo en cualquier caso.', ar: 'تتطلب هذه اللعبة مشغلًا خارجيًا أو التحقق من الحساب (حساب EA). نظرًا لأن هذه اللعبة تحتوي أيضًا على Denuvo، فقد يكون من المستحيل لعبها بأي حال من الأحوال.' },
    'Primary Server': { en: 'Primary Server', fr: 'Serveur primaire', es: 'Servidor primario', ar: 'السيرفر الأساسي' },
    'Pre-installed': { en: 'Pre-installed', fr: 'Pré-installé', es: 'Preinstalado', ar: 'مثبت مسبقاً' },

    'SHOW': { en: 'SHOW', fr: 'AFFICHER', es: 'MOSTRAR', ar: 'عرض' },
    'HIDE': { en: 'HIDE', fr: 'MASQUER', es: 'OCULTAR', ar: 'إخفاء' },
    'Pre-installation:': { en: 'Pre-installation:', fr: 'Pré-installation:', es: 'Preinstalación:', ar: 'تثبيت مسبق:' },
    'These games are already pre-installed. You don\'t need to run a setup. Just download, extract, and play instantly!': { en: 'These games are already pre-installed. You don\'t need to run a setup. Just download, extract, and play instantly!', fr: 'Ces jeux sont déjà pré-installés. Vous n\'avez pas besoin de lancer une configuration. Téléchargez, extrayez et jouez instantanément !', es: 'Estos juegos ya están preinstalados. No necesitas ejecutar una configuración. ¡Solo descarga, extrae y juega al instante!', ar: 'هذه الألعاب مثبتة مسبقًا. لا تحتاج إلى تشغيل التثبيت. فقط قم بالتحميل وفك الضغط والعب فورًا!' },
    'AnkerGames Server - Part': { en: 'AnkerGames Server - Part', fr: 'Serveur AnkerGames - Partie', es: 'Servidor AnkerGames - Parte', ar: 'سيرفر AnkerGames - جزء' },
    'Pre-installed Server': { en: 'Pre-installed Server', fr: 'Serveur pré-installé', es: 'Servidor preinstalado', ar: 'سيرفر مثبت مسبقًا' },

    'Watch Tutorial': { en: 'Watch Tutorial', fr: 'Regarder le tutoriel', es: 'Ver tutorial', ar: 'شاهد الشرح' },
    'Get DLCs / Updates': { en: 'Get DLCs / Updates', fr: 'Obtenir les DLC / Mises à jour', es: 'Obtener DLCs / Actualizaciones', ar: 'الحصول على الإضافات / التحديثات' },

    'Follow these steps to safely install and set up your application.': { en: 'Follow these steps to safely install and set up your application.', fr: 'Suivez ces étapes pour installer et configurer votre application en toute sécurité.', es: 'Sigue estos pasos para instalar y configurar tu aplicación de forma segura.', ar: 'اتبع هذه الخطوات لتثبيت وإعداد تطبيقك بأمان.' },

    'SecretAreaMessage1': { en: 'Support the original developers and creators by purchasing legitimate copies of their products.', fr: 'Soutenez les développeurs et créateurs originaux en achetant des copies légitimes de leurs produits.', es: 'Apoya a los desarrolladores y creadores originales comprando copias legítimas de sus productos.', ar: 'ادعم المطورين والمبدعين الأصليين من خلال شراء نسخ شرعية من منتجاتهم.' },
    'SecretAreaMessage2': { en: 'All trademarks, copyrights, and intellectual property belong to their respective owners.', fr: 'Toutes les marques, droits d\'auteur et propriétés intellectuelles appartiennent à leurs propriétaires respectifs.', es: 'Todas las marcas comerciales, derechos de autor y propiedad intelectual pertenecen a sus respectivos dueños.', ar: 'جميع العلامات التجارية وحقوق النشر والملكية الفكرية هي ملك لأصحابها.' },
    'SecretAreaMessage3': { en: 'If you are a rights holder and wish to request content removal, please contact us.', fr: 'Si vous êtes titulaire de droits et souhaitez demander la suppression de contenu, veuillez nous contacter.', es: 'Si usted es un titular de derechos y desea solicitar la eliminación de contenido, contáctenos.', ar: 'إذا كنت صاحب حقوق وترغب في طلب إزالة المحتوى، يرجى التواصل معنا.' },
    'Community Score': { en: 'Community Score', fr: 'Score de la communauté', es: 'Puntuación de la comunidad', ar: 'تقييم المجتمع' },
    'VERIFIED': { en: 'VERIFIED', fr: 'VÉRIFIÉ', es: 'VERIFICADO', ar: 'تم التحقق' },

    'Reply': { en: 'Reply', fr: 'Répondre', es: 'Responder', ar: 'رد' },
    'Replies': { en: 'Replies', fr: 'Réponses', es: 'Respuestas', ar: 'ردود' },
    'Post': { en: 'Post', fr: 'Publier', es: 'Publicar', ar: 'نشر' },
    'Add a reply...': { en: 'Add a reply...', fr: 'Ajouter une réponse...', es: 'Añadir una respuesta...', ar: 'أضف رداً...' },

    'Post Intel': { en: 'Post Intel', fr: 'Publier les informations', es: 'Publicar información', ar: 'نشر المعلومات' },

    'Your Alias (Optional)...': { en: 'Your Alias (Optional)...', fr: 'Votre alias (Optionnel)...', es: 'Tu alias (Opcional)...', ar: 'اسمك المستعار (اختياري)...' },
    'Drop your intel, review, or funny thoughts here...': { en: 'Drop your intel, review, or funny thoughts here...', fr: 'Déposez vos informations, critiques ou pensées amusantes ici...', es: 'Deja tu información, reseña o pensamientos divertidos aquí...', ar: 'اترك معلوماتك، مراجعتك، أو أفكارك المضحكة هنا...' },

    'SecretArea Says :': { en: 'SecretArea Says :', fr: 'SecretArea Dit :', es: 'SecretArea Dice :', ar: 'SecretArea يقول :' },
    'N E X A 1337 Says :': { en: 'SecretArea Says :', fr: 'SecretArea Dit :', es: 'SecretArea Dice :', ar: 'SecretArea يقول :' },
    'Game Size Info': { en: 'Game Size Info', fr: 'Informations sur la taille du jeu', es: 'Información del tamaño del juego', ar: 'معلومات حجم اللعبة' },
    'Overview': { en: 'Overview', fr: 'Aperçu', es: 'Resumen', ar: 'نظرة عامة' },
    'System Requirements': { en: 'System Requirements', fr: 'Exigences du système', es: 'Requisitos del sistema', ar: 'متطلبات النظام' },
    'Can I Run It? (Smart Check)': { en: 'Can I Run It? (Smart Check)', fr: 'Puis-je l\'exécuter ? (Vérification intelligente)', es: '¿Puedo ejecutarlo? (Verificación inteligente)', ar: 'هل يمكنني تشغيله؟ (فحص ذكي)' },
    'Tools You Need': { en: 'Tools You Need', fr: 'Outils dont vous avez besoin', es: 'Herramientas que necesitas', ar: 'الأدوات التي تحتاجها' },
    'Steps You Need': { en: 'Steps You Need', fr: 'Étapes dont vous avez besoin', es: 'Pasos que necesitas', ar: 'الخطوات التي تحتاجها' },
    'Installation Guide': { en: 'Installation Guide', fr: 'Guide d\'installation', es: 'Guía de instalación', ar: 'دليل التثبيت' },
    'Download Channels': { en: 'Download Channels', fr: 'Canaux de téléchargement', es: 'Canales de descarga', ar: 'قنوات التحميل' },
    'ONE PASSION. ONE COMMUNITY. FREEDOM TO PLAY.': { en: 'ONE PASSION. ONE COMMUNITY. FREEDOM TO PLAY.', fr: 'UNE PASSION. UNE COMMUNAUTÉ. LIBERTÉ DE JOUER.', es: 'UNA PASIÓN. UNA COMUNIDAD. LIBERTAD PARA JUGAR.', ar: 'شغف واحد. مجتمع واحد. حرية اللعب.' },
    'JOIN THE PACK. PLAY WITHOUT LIMITS.': { en: 'JOIN THE PACK. PLAY WITHOUT LIMITS.', fr: 'REJOIGNEZ LA MEUTE. JOUEZ SANS LIMITES.', es: 'ÚNETE A LA MANADA. JUEGA SIN LÍMITES.', ar: 'انضم إلى المجموعة. العب بلا حدود.' },
    'Connect with gamers in our official Discord server and Telegram channel. Get instant release alerts, request your favorite titles, verify mirror updates, and get fast help from the SecretArea community anytime.': { en: 'Connect with gamers in our official Discord server and Telegram channel. Get instant release alerts, request your favorite titles, verify mirror updates, and get fast help from the SecretArea community anytime.', fr: 'Connectez-vous avec d\'autres joueurs sur notre serveur Discord officiel et notre canal Telegram. Recevez des alertes de sorties instantanées, demandez vos jeux préférés, vérifiez les mises à jour des miroirs et obtenez de l\'aide rapidement à tout moment.', es: 'Conéctate con jugadores en nuestro servidor oficial de Discord y canal de Telegram. Recibe alertas instantáneas de lanzamientos, solicita tus títulos favoritos, verifica actualizaciones de enlaces y obtén ayuda rápida en cualquier momento.', ar: 'تواصل مع اللاعبين في خادم ديسكورد الرسمي وقناة تيليجرام. احصل على تنبيهات الإصدارات الفورية، اطلب ألعابك المفضلة، تابع تحديثات الروابط، واحصل على مساعدة سريعة من مجتمع SecretArea في أي وقت.' },
    'ACTIVE COMMUNITY ON DISCORD & TELEGRAM': { en: 'ACTIVE COMMUNITY ON DISCORD & TELEGRAM', fr: 'COMMUNAUTÉ ACTIVE SUR DISCORD & TELEGRAM', es: 'COMUNIDAD ACTIVA EN DISCORD Y TELEGRAM', ar: 'مجتمع نشط على ديسكورد وتيليجرام' },
    'Join Discord': { en: 'Join Discord', fr: 'Rejoindre Discord', es: 'Unirse a Discord', ar: 'انضم إلى ديسكورد' },
    'Join Telegram': { en: 'Join Telegram', fr: 'Rejoindre Telegram', es: 'Unirse a Telegram', ar: 'انضم إلى تيليجرام' },
    'JOIN THE PACK': { en: 'JOIN THE PACK', fr: 'REJOINDRE LA MEUTE', es: 'ÚNETE A LA MANADA', ar: 'انضم إلى المجموعة' },
    'Daily drops, fast support & zero clutter.': { en: 'Daily drops, fast support & zero clutter.', fr: 'Sorties quotidiennes, support rapide & zéro encombrement.', es: 'Lanzamientos diarios, soporte rápido y cero distracciones.', ar: 'إصدارات يومية، دعم سريع وبدون أي فوضى.' },
    'Your passion belongs here.': { en: 'Your passion belongs here.', fr: 'Votre passion est à sa place ici.', es: 'Tu pasión pertenece aquí.', ar: 'شغفك ينتمي إلى هنا.' },
    'Recommended For You': { en: 'Recommended For You', fr: 'Recommandé pour vous', es: 'Recomendado para ti', ar: 'موصى به لك' },
    'FUEL THE MOVEMENT': { en: 'FUEL THE MOVEMENT', fr: 'ALIMENTEZ LE MOUVEMENT', es: 'IMPULSA EL MOVIMIENTO', ar: 'ادعم حركتنا' },
    'BEHIND EVERY GREAT RELEASE IS YOU': { en: 'BEHIND EVERY GREAT RELEASE IS YOU', fr: 'DERRIÈRE CHAQUE GRANDE SORTIE, IL Y A VOUS', es: 'DETRÁS DE CADA GRAN LANZAMIENTO ESTÁS TÚ', ar: 'وراء كل إصدار عظيم أنتم' },
    'We provide free access to premium content. Help us upgrade servers, maintain our platforms, and drop more exclusive gifts. Every contribution keeps the project alive and thriving.': { en: 'We provide free access to premium content. Help us upgrade servers, maintain our platforms, and drop more exclusive gifts. Every contribution keeps the project alive and thriving.', fr: 'Nous offrons un accès gratuit à du contenu premium. Aidez-nous à mettre à niveau les serveurs, à maintenir nos plateformes et à proposer plus de cadeaux exclusifs. Chaque contribution maintient le projet en vie et prospère.', es: 'Ofrecemos acceso gratuito a contenido premium. Ayúdanos a mejorar los servidores, mantener nuestras plataformas y lanzar más regalos exclusivos. Cada contribución mantiene el proyecto vivo y próspero.', ar: 'نحن نوفر وصولاً مجانيًا إلى المحتوى المميز. ساعدنا في ترقية الخوادم والحفاظ على منصاتنا وتقديم المزيد من الهدايا الحصرية. كل مساهمة تبقي المشروع حيًا ومزدهرًا.' },
    'YOUR SUPPORT MATTERS': { en: 'YOUR SUPPORT MATTERS', fr: 'VOTRE SOUTIEN COMPTE', es: 'TU APOYO IMPORTA', ar: 'دعمك يهمنا' },
    'KEEP THE GAME ALIVE': { en: 'KEEP THE GAME ALIVE', fr: 'GARDEZ LE JEU EN VIE', es: 'MANTÉN EL JUEGO VIVO', ar: 'أبقِ اللعبة حية' },
    'Every contribution goes directly into server upgrades, faster downloads, and exclusive new features. Join the elite supporters who make this community possible.': { en: 'Every contribution goes directly into server upgrades, faster downloads, and exclusive new features. Join the elite supporters who make this community possible.', fr: 'Chaque contribution va directement dans l\'amélioration des serveurs, des téléchargements plus rapides et de nouvelles fonctionnalités exclusives. Rejoignez les supporters d\'élite qui rendent cette communauté possible.', es: 'Cada contribución se destina directamente a mejorar los servidores, descargas más rápidas y nuevas funciones exclusivas. Únete a los seguidores de élite que hacen posible esta comunidad.', ar: 'تذهب كل مساهمة مباشرة إلى ترقية الخوادم وتسريع التحميل وميزات حصرية جديدة. انضم إلى داعمي النخبة الذين يجعلون هذا المجتمع ممكنًا.' },
    'Download Channels / Via Telegram': { en: 'Download Channels / Via Telegram', fr: 'Canaux de téléchargement / Via Telegram', es: 'Canales de descarga / Vía Telegram', ar: 'قنوات التحميل / عبر تليجرام' },
    'Game Trailer': { en: 'Game Trailer', fr: 'Bande-annonce du jeu', es: 'Tráiler del juego', ar: 'مقطع اللعبة' },
    'Close Trailer': { en: 'Close Trailer', fr: 'Fermer la bande-annonce', es: 'Cerrar tráiler', ar: 'إغلاق المقطع' },
    'Report Broken Link': { en: 'Report Broken Link', fr: 'Signaler un lien brisé', es: 'Reportar enlace roto', ar: 'الإبلاغ عن رابط معطل' },
    'Join the Conversation': { en: 'Join the Conversation', fr: 'Rejoindre la conversation', es: 'Únete a la conversación', ar: 'انضم إلى المحادثة' },
    'File Size': { en: 'File Size', fr: 'Taille du fichier', es: 'Tamaño del archivo', ar: 'حجم الملف' },
    'Status by %': { en: 'Status by %', fr: 'Statut en %', es: 'Estado por %', ar: 'الحالة بـ %' },
    'Downloads': { en: 'Downloads', fr: 'Téléchargements', es: 'Descargas', ar: 'التنزيلات' },
    'Repack Size': { en: 'Repack Size', fr: 'Taille du Repack', es: 'Tamaño del Repack', ar: 'حجم النسخة المضغوطة' },
    'Original Size': { en: 'Original Size', fr: 'Taille originale', es: 'Tamaño original', ar: 'الحجم الأصلي' },
    'Languages': { en: 'Languages', fr: 'Langues', es: 'Idiomas', ar: 'اللغات' },
    'Denuvo DRM Detected': { en: 'Denuvo DRM Detected', fr: 'Denuvo DRM Détecté', es: 'Denuvo DRM Detectado', ar: 'تم اكتشاف حماية Denuvo' },
    'This game uses Denuvo Anti-Tampering DRM. There is currently no known public bypass for Denuvo, meaning you likely will NOT be able to play this game. However, there\'s a slight chance it might be available in the': {
      en: 'This game uses Denuvo Anti-Tampering DRM. There is currently no known public bypass for Denuvo, meaning you likely will NOT be able to play this game. However, there\'s a slight chance it might be available in the',
      fr: 'Ce jeu utilise la protection DRM anti-falsification Denuvo. Il n\'existe actuellement aucun contournement public connu pour Denuvo, ce qui signifie que vous ne pourrez probablement PAS jouer à ce jeu. Cependant, il y a une légère chance qu\'il soit disponible dans le',
      es: 'Este juego utiliza el sistema DRM anti-manipulación Denuvo. Actualmente no existe ningún bypass público conocido para Denuvo, lo que significa que probablemente NO podrás jugar a este juego. Sin embargo, hay una pequeña posibilidad de que esté disponible en',
      ar: 'تستخدم هذه اللعبة حماية Denuvo Anti-Tampering DRM. لا يوجد حالياً أي تخطي عام معروف لحماية Denuvo، مما يعني أنك على الأرجح لن تتمكن من تشغيل هذه اللعبة. ومع ذلك، هناك احتمال بسيط أن تكون متوفرة في'
    },
    'with a bypass.': { en: 'with a bypass.', fr: 'avec un contournement.', es: 'con un bypass.', ar: 'مع تخطي للحماية.' },
    'Download at your own risk.': { en: 'Download at your own risk.', fr: 'Téléchargez à vos propres risques.', es: 'Descarga bajo tu propio riesgo.', ar: 'حمل على مسؤوليتك الخاصة.' },
    'In Game': { en: 'In Game', fr: 'En jeu', es: 'En el juego', ar: 'في اللعبة' },
    'Join Channel': { en: 'Join Channel', fr: 'Rejoindre le canal', es: 'Unirse al canal', ar: 'انضم للقناة' },
    'Download Via Telegram': { en: 'Download Via Telegram', fr: 'Télécharger via Telegram', es: 'Descargar Vía Telegram', ar: 'التحميل عبر تليجرام' },
    'Master File': { en: 'Master File', fr: 'Fichier maître', es: 'Archivo maestro', ar: 'الملف الرئيسي' },
    'Read': { en: 'Read', fr: 'Lire', es: 'Leer', ar: 'اقرأ' },
    'Third-Party Account Required': { en: 'Third-Party Account Required', fr: 'Compte tiers requis', es: 'Se requiere cuenta de terceros', ar: 'يتطلب حساب جهة خارجية' },
    'Third-Party Account/Launcher Required': { en: 'Third-Party Account/Launcher Required', fr: 'Compte tiers / Lanceur requis', es: 'Cuenta de terceros / Lanzador requerido', ar: 'يتطلب حساب / مشغل جهة خارجية' },
    'This game requires an external launcher or account verification (EA Account).': {
      en: 'This game requires an external launcher or account verification (EA Account).',
      fr: 'Ce jeu nécessite un lanceur externe ou une vérification de compte (Compte EA).',
      es: 'Este juego requiere un lanzador externo o verificación de cuenta (Cuenta EA).',
      ar: 'تتطلب هذه اللعبة مشغلاً خارجياً أو التحقق من الحساب (حساب EA).'
    },

    'Decrypting Data Stream...': { en: 'Decrypting Data Stream...', fr: 'Décryptage du flux de données...', es: 'Descifrando el flujo de datos...', ar: 'جاري فك تشفير البيانات...' },
    'Request This Item': { en: 'Request This Item', fr: 'Demander cet article', es: 'Solicitar este artículo', ar: 'طلب هذا العنصر' },

    'All Studios': { en: 'All Studios', fr: 'Tous les studios', es: 'Todos los estudios', ar: 'جميع الاستوديوهات' },
    'All Companies': { en: 'All Companies', fr: 'Toutes les entreprises', es: 'Todas las empresas', ar: 'جميع الشركات' },
    'Total Found': { en: 'Total Found', fr: 'Trouvés au total', es: 'Total Encontrado', ar: 'الإجمالي الموجود' },
    'SEARCH PROFILES...': { en: 'SEARCH PROFILES...', fr: 'RECHERCHE DE PROFILS...', es: 'BUSCAR PERFILES...', ar: 'ابحث عن الملفات الشخصية...' },
    'Item': { en: 'Item', fr: 'Article', es: 'Artículo', ar: 'عنصر' },
    'Items': { en: 'Items', fr: 'Articles', es: 'Artículos', ar: 'عناصر' },
    'No Profiles Found': { en: 'No Profiles Found', fr: 'Aucun profil trouvé', es: 'No se encontraron perfiles', ar: 'لم يتم العثور على ملفات شخصية' },
    'Try adjusting your search criteria.': { en: 'Try adjusting your search criteria.', fr: 'Essayez de modifier vos critères de recherche.', es: 'Intenta ajustar tus criterios de búsqueda.', ar: 'حاول تعديل معايير البحث الخاصة بك.' },

    'We found a similar item in that section. Are you sure you want to request it?': { en: 'We found a similar item in that section. Are you sure you want to request it?', fr: 'Nous avons trouvé un article similaire dans cette section. Êtes-vous sûr de vouloir le demander ?', es: 'Encontramos un artículo similar en esa sección. ¿Estás seguro de que quieres solicitarlo?', ar: 'لقد وجدنا عنصراً مشابهاً في هذا القسم. هل أنت متأكد أنك تريد طلبه؟' },
    'Auto-categorized based on title': { en: 'Auto-categorized based on title', fr: 'Auto-catégorisé selon le titre', es: 'Autocategorizado basado en el título', ar: 'تم التصنيف تلقائياً بناءً على العنوان' },
    'Section': { en: 'Section', fr: 'Section', es: 'Sección', ar: 'القسم' },
    'Message to Admin (Optional)': { en: 'Message to Admin (Optional)', fr: 'Message à l\'administrateur (Facultatif)', es: 'Mensaje al Administrador (Opcional)', ar: 'رسالة للمسؤول (اختياري)' },

    'Games in Series': { en: 'Games in Series', fr: 'Jeux de la série', es: 'Juegos en la serie', ar: 'الألعاب في السلسلة' },
    'Best': { en: 'Best', fr: 'Meilleur', es: 'Mejor', ar: 'الأفضل' },
    'No additional images available for this series.': { en: 'No additional images available for this series.', fr: 'Aucune image supplémentaire disponible pour cette série.', es: 'No hay imágenes adicionales disponibles para esta serie.', ar: 'لا توجد صور إضافية متاحة لهذه السلسلة.' },

    'Includes:': { en: 'Includes:', fr: 'Comprend:', es: 'Incluye:', ar: 'يشمل:' },
    'Please do not change passwords. These are community accounts.': { en: 'Please do not change passwords. These are community accounts.', fr: 'Veuillez ne pas changer les mots de passe. Ce sont des comptes communautaires.', es: 'Por favor, no cambie las contraseñas. Estas son cuentas comunitarias.', ar: 'يرجى عدم تغيير كلمات المرور. هذه حسابات مجتمعية المشتركة.' },
    'Copy Username': { en: 'Copy Username', fr: 'Copier le nom d\'utilisateur', es: 'Copiar nombre de usuario', ar: 'نسخ اسم المستخدم' },
    'Email / Username': { en: 'Email / Username', fr: 'E-mail / Nom d\'utilisateur', es: 'Correo / Nombre de usuario', ar: 'البريد الإلكتروني / اسم المستخدم' },
    'Copy Email': { en: 'Copy Email', fr: 'Copier l\'e-mail', es: 'Copiar correo', ar: 'نسخ البريد الإلكتروني' },
    'Visit Service': { en: 'Visit Service', fr: 'Visiter le service', es: 'Visitar servicio', ar: 'زيارة الخدمة' },
    'Showing': { en: 'Showing', fr: 'Affichage de', es: 'Mostrando', ar: 'عرض' },
    'to': { en: 'to', fr: 'à', es: 'a', ar: 'إلى' },
    'of': { en: 'of', fr: 'sur', es: 'de', ar: 'من' },
    'gifts': { en: 'gifts', fr: 'cadeaux', es: 'regalos', ar: 'هدايا' },
    'Loading Gateway': { en: 'Loading Gateway', fr: 'Chargement de la passerelle', es: 'Cargando pasarela', ar: 'جاري تحميل البوابة' },
    'Leading developers by released items': { en: 'Leading developers by released items', fr: 'Principaux développeurs par articles publiés', es: 'Principales desarrolladores por artículos publicados', ar: 'أبرز المطورين حسب الإصدارات' },
    'View Directory': { en: 'View Directory', fr: 'Voir l\'annuaire', es: 'Ver directorio', ar: 'عرض الدليل' },
    'Download for': { en: 'Download for', fr: 'Télécharger pour', es: 'Descargar para', ar: 'تحميل لـ' },
    'Desktop App': { en: 'Desktop App', fr: 'Application de bureau', es: 'Aplicación de escritorio', ar: 'تطبيق سطح المكتب' },
    'SecretArea Desktop': { en: 'SecretArea Desktop', fr: 'SecretArea Desktop', es: 'SecretArea Desktop', ar: 'SecretArea Desktop' },
    'Download & Install Guide': {
      en: 'Download & Install Guide',
      fr: 'Téléchargement & Guide',
      es: 'Descarga y Guía',
      ar: 'التحميل ودليل التثبيت'
    },
    'Get SecretArea Desktop': {
      en: 'Get SecretArea Desktop',
      fr: 'Obtenir SecretArea Desktop',
      es: 'Obtener SecretArea Desktop',
      ar: 'احصل على SecretArea Desktop'
    },
    'Your Games.': {
      en: 'Your Games.',
      fr: 'Vos Jeux.',
      es: 'Tus Juegos.',
      ar: 'ألعابك المفضلة.'
    },
    'One Desktop Experience.': {
      en: 'One Desktop Experience.',
      fr: 'Une Expérience Bureau.',
      es: 'Una Experiencia de Escritorio.',
      ar: 'في تجربة سطح مكتب واحدة.'
    },
    'Installer (.exe)': {
      en: 'Installer (.exe)',
      fr: 'Installateur (.exe)',
      es: 'Instalador (.exe)',
      ar: 'مثبت (.exe)'
    },
    '.deb & .AppImage': {
      en: '.deb & .AppImage',
      fr: '.deb & .AppImage',
      es: '.deb y .AppImage',
      ar: '.deb و .AppImage'
    },
    'Apple Silicon & Intel': {
      en: 'Apple Silicon & Intel',
      fr: 'Apple Silicon & Intel',
      es: 'Apple Silicon e Intel',
      ar: 'Apple Silicon و Intel'
    },
    'Android App': { en: 'Android App', fr: 'Application Android', es: 'Aplicación de Android', ar: 'تطبيق أندرويد' },
    'Meet SecretArea Desktop': {
      en: 'Meet SecretArea Desktop',
      fr: 'Découvrez SecretArea Desktop',
      es: 'Conoce SecretArea Desktop',
      ar: 'تعرّف على تطبيق SecretArea Desktop'
    },
    'Your Gaming World. Beyond the Browser.': {
      en: 'Your Gaming World. Beyond the Browser.',
      fr: 'Votre univers gaming. Au-delà du navigateur.',
      es: 'Tu mundo gaming. Más allá del navegador.',
      ar: 'عالم الألعاب الخاص بك. أبعد من المتصفح.'
    },
    'Discover the next level of SecretArea with a dedicated desktop experience. Enjoy your gaming hub with powerful desktop tools, downloads, hardware monitoring, and more.': {
      en: 'Discover the next level of SecretArea with a dedicated desktop experience. Enjoy your gaming hub with powerful desktop tools, downloads, hardware monitoring, and more.',
      fr: 'Découvrez le niveau supérieur de SecretArea avec une expérience de bureau dédiée. Profitez de votre hub gaming avec des outils puissants, des téléchargements, la surveillance matérielle et bien plus encore.',
      es: 'Descubre el siguiente nivel de SecretArea con una experiencia de escritorio dedicada. Disfruta de tu centro de juegos con herramientas potentes, descargas, monitoreo de hardware y mucho más.',
      ar: 'اكتشف المستوى التالي من SecretArea مع تجربة سطح مكتب مخصصة. استمتع بمركز الألعاب الخاص بك مع أدوات سطح مكتب قوية، وتنزيلات، ومراقبة العتاد، والمزيد.'
    },
    'Windows': { en: 'Windows', fr: 'Windows', es: 'Windows', ar: 'ويندوز' },
    'Linux': { en: 'Linux', fr: 'Linux', es: 'Linux', ar: 'لينكس' },
    'macOS': { en: 'macOS', fr: 'macOS', es: 'macOS', ar: 'ماك (macOS)' },
    'Coming Soon': { en: 'Coming Soon', fr: 'Bientôt disponible', es: 'Próximamente', ar: 'قريباً' },
    'All rights reserved.': { en: 'All rights reserved.', fr: 'Tous droits réservés.', es: 'Todos los derechos reservados.', ar: 'جميع الحقوق محفوظة.' },
    'Built by :': { en: 'Built by :', fr: 'Construit par :', es: 'Construido por :', ar: 'تم التطوير بواسطة :' },
    'SecretArea Ecosystem': { en: 'SecretArea Ecosystem', fr: 'Écosystème SecretArea', es: 'Ecosistema SecretArea', ar: 'نظام SecretArea' },
    'N E X A 1337 Ecosystem': { en: 'SecretArea Ecosystem', fr: 'Écosystème SecretArea', es: 'Ecosistema SecretArea', ar: 'نظام SecretArea' },
    'clicks': { en: 'clicks', fr: 'clics', es: 'clics', ar: 'نقرة' },

    'OPEN WORLD': { en: 'OPEN WORLD', fr: 'MONDE OUVERT', es: 'MUNDO ABIERTO', ar: 'عالم مفتوح' },
    'YOU MUST PLAY': { en: 'YOU MUST PLAY', fr: 'VOUS DEVEZ JOUER', es: 'DEBES JUGAR', ar: 'يجب أن تلعبها' },
    'From Fantasy Kingdoms to Chaotic Cities': { en: 'From Fantasy Kingdoms to Chaotic Cities', fr: 'Des royaumes fantastiques aux villes chaotiques', es: 'Desde reinos de fantasía hasta ciudades caóticas', ar: 'من الممالك الخيالية إلى المدن الفوضوية' },
    'The Best Game Series On PC': { en: 'The Best Game Series On PC', fr: 'Les meilleures séries de jeux sur PC', es: 'Las mejores series de juegos para PC', ar: 'أفضل سلاسل الألعاب على الكمبيوتر' },
    'Explore the most iconic and critically acclaimed gaming franchises of all time.': { en: 'Explore the most iconic and critically acclaimed gaming franchises of all time.', fr: 'Explorez les franchises de jeux les plus emblématiques et les plus saluées par la critique de tous les temps.', es: 'Explora las franquicias de juegos más icónicas y aclamadas por la crítica de todos los tiempos.', ar: 'استكشف أشهر سلاسل الألعاب وأكثرها استحساناً في كل العصور.' },

    'View Profile': { en: 'View Profile', fr: 'Voir le profil', es: 'Ver Perfil', ar: 'عرض الحساب' },
    'Remove from Stash': { en: 'Remove from Stash', fr: 'Retirer de la Réserve', es: 'Quitar del Alijo', ar: 'إزالة من المفضلة' },
    'Add to Stash': { en: 'Add to Stash', fr: 'Ajouter à la Réserve', es: 'Añadir al Alijo', ar: 'إضافة للمفضلة' },
    'MY STASH': { en: 'MY STASH', fr: 'MA RÉSERVE', es: 'MI ALIJO', ar: 'مفضلتي' },
    'Download Now': { en: 'Download Now', fr: 'Télécharger', es: 'Descargar Ahora', ar: 'تحميل الآن' },
    'Download Part': { en: 'Download Part', fr: 'Télécharger la Partie', es: 'Descargar Parte', ar: 'تحميل الجزء' },
    'DataNodes (Speed & Usability)': { en: 'DataNodes (Speed & Usability)', fr: 'DataNodes (Vitesse et Convivialité)', es: 'DataNodes (Velocidad y Usabilidad)', ar: 'داتا نودز (سرعة وسهولة استخدام)' },
    'Part': { en: 'Part', fr: 'Partie', es: 'Parte', ar: 'جزء' },
    'Details': { en: 'Details', fr: 'Détails', es: 'Detalles', ar: 'التفاصيل' },
    'Item Title *': { en: 'Item Title *', fr: 'Titre de l\'article *', es: 'Título del artículo *', ar: 'عنوان العنصر *' },
    'Already in Area?': { en: 'Already in Area?', fr: 'Déjà dans la zone ?', es: '¿Ya en el Área?', ar: 'موجود مسبقاً؟' },
    'Image URL (Optional)': { en: 'Image URL (Optional)', fr: 'URL de l\'image (Optionnel)', es: 'URL de la imagen (Opcional)', ar: 'رابط الصورة (اختياري)' },
    'Information / Instructions': { en: 'Information / Instructions', fr: 'Informations / Instructions', es: 'Información / Instrucciones', ar: 'معلومات / تعليمات' },
    'Any specific version or details?': { en: 'Any specific version or details?', fr: 'Une version ou des détails spécifiques ?', es: '¿Alguna versión o detalles específicos?', ar: 'أي إصدار أو تفاصيل محددة؟' },
    'Keep the servers alive': { en: 'Keep the servers alive', fr: 'Gardez les serveurs en vie', es: 'Mantenga los servidores vivos', ar: 'أبقِ الخوادم تعمل' },
    'Support SecretArea': { en: 'Support SecretArea', fr: 'Soutenez SecretArea', es: 'Apoya a SecretArea', ar: 'ادعم منصة SecretArea' },
    'Supporter Hub': { en: 'Supporter Hub', fr: 'Espace Donateur', es: 'Zona de Apoyo', ar: 'مركز الدعم والتبرع' },
    'Instant Gateway': { en: 'Instant Gateway', fr: 'Passerelle Instantanée', es: 'Pasarela Rápida', ar: 'بوابة الدفع الفوري' },
    'Direct Monero (XMR)': { en: 'Direct Monero (XMR)', fr: 'Monero Direct (XMR)', es: 'Monero Directo (XMR)', ar: 'تحويل مونيرو المباشر' },
    'Wallets & Guide': { en: 'Wallets & Guide', fr: 'Portefeuilles & Guide', es: 'Billeteras y Guía', ar: 'المحافظ وكيفية الدفع' },
    'Updated Daily': { en: 'Updated Daily', fr: 'Mis à jour quotidiennement', es: 'Actualizado a diario', ar: 'يتم التحديث يومياً' },
    'No accounts available right now. Check back later!': { en: 'No accounts available right now. Check back later!', fr: 'Aucun compte disponible pour le moment. Revenez plus tard !', es: 'No hay cuentas disponibles en este momento. ¡Vuelva a consultar más tarde!', ar: 'لا توجد حسابات متاحة الآن. تحقق مرة أخرى لاحقاً!' },
    'Exclusive Premium Accounts': { en: 'Exclusive Premium Accounts', fr: 'Comptes Premium Exclusifs', es: 'Cuentas Premium Exclusivas', ar: 'حسابات مدفوعة حصرية' },
    'No Gifts Right Now': { en: 'No Gifts Right Now', fr: 'Aucun Cadeau pour le Moment', es: 'No Hay Regalos en Este Momento', ar: 'لا توجد هدايا الآن' },
    'We continuously restock new premium accounts. Check back later!': { en: 'We continuously restock new premium accounts. Check back later!', fr: 'Nous réapprovisionnons continuellement. Revenez plus tard !', es: 'Reposicionamos continuamente. ¡Vuelva a consultar más tarde!', ar: 'نقوم بتجديد الحسابات المدفوعة باستمرار. تحقق مرة أخرى لاحقاً!' },
    'Show Telemetry View': { en: 'Show Telemetry View', fr: 'Afficher la télémétrie', es: 'Mostrar vista de telemetría', ar: 'عرض حالة الشبكة' },
    'Hide Telemetry View': { en: 'Hide Telemetry View', fr: 'Masquer la télémétrie', es: 'Ocultar vista de telemetría', ar: 'إخفاء حالة الشبكة' },
    'LIVE TELEMETRY': { en: 'LIVE TELEMETRY', fr: 'TÉLÉMÉTRIE EN DIRECT', es: 'TELEMETRÍA EN VIVO', ar: 'حالة الشبكة الحية' },
    'Bandwidth Timeline': { en: 'Bandwidth Timeline', fr: 'Chronologie de la bande passante', es: 'Línea de tiempo de ancho de banda', ar: 'مخطط سرعة النقل' },
    'Network Stability': { en: 'Network Stability', fr: 'Stabilité du réseau', es: 'Estabilidad de red', ar: 'استقرار الشبكة' },
    'Latency & Loss': { en: 'Latency & Loss', fr: 'Latence et perte', es: 'Latencia y pérdida', ar: 'الاستجابة وفقدان الحزم' },
    'ms jitter': { en: 'ms jitter', fr: 'ms gigue', es: 'ms fluctuación', ar: 'مللي ثانية تذبذب' },
    'packet loss': { en: 'packet loss', fr: 'perte de paquets', es: 'pérdida de paquetes', ar: 'فقدان الحزم' },
    'Quality': { en: 'Quality', fr: 'Qualité', es: 'Calidad', ar: 'الجودة' },
    'Stability': { en: 'Stability', fr: 'Stabilité', es: 'Estabilidad', ar: 'الاستقرار' },
    'Diagnostics & Context': { en: 'Diagnostics & Context', fr: 'Diagnostics et contexte', es: 'Diagnóstico y contexto', ar: 'التشخيص والسياق' },
    'Confidence': { en: 'Confidence', fr: 'Confiance', es: 'Confianza', ar: 'دقة القياس' },
    'Bufferbloat': { en: 'Bufferbloat', fr: 'Bufferbloat', es: 'Bufferbloat', ar: 'تأخر التخزين المؤقت' },
    'ISP': { en: 'ISP', fr: 'FAI', es: 'Proveedor', ar: 'مزود الخدمة' },
    'IP': { en: 'IP', fr: 'IP', es: 'IP', ar: 'عنوان IP' },
    'Location': { en: 'Location', fr: 'Localisation', es: 'Ubicación', ar: 'الموقع الجغرافي' },
    'Testing via:': { en: 'Testing via:', fr: 'Test via :', es: 'Probando vía:', ar: 'الاختبار عبر:' },
    'Auto Select Best Server': { en: 'Auto Select Best Server', fr: 'Sélection automatique du meilleur serveur', es: 'Selección automática del mejor servidor', ar: 'تحديد أفضل خادم تلقائياً' },
    'Cloudflare (Global) - 100MB': { en: 'Cloudflare (Global) - 100MB', fr: 'Cloudflare (Mondial) - 100 Mo', es: 'Cloudflare (Global) - 100 MB', ar: 'كلاود فلير (عالمي) - 100 ميغابايت' },
    'Cloudflare (Global) - 10MB': { en: 'Cloudflare (Global) - 10MB', fr: 'Cloudflare (Mondial) - 10 Mo', es: 'Cloudflare (Global) - 10 MB', ar: 'كلاود فلير (عالمي) - 10 ميغابايت' },
    'Cloudflare (Global) - Fast': { en: 'Cloudflare (Global) - Fast', fr: 'Cloudflare (Mondial) - Rapide', es: 'Cloudflare (Global) - Rápido', ar: 'كلاود فلير (عالمي) - سريع' },
    'Download': { en: 'Download', fr: 'Téléchargement', es: 'Descarga', ar: 'التحميل' },
    'Upload': { en: 'Upload', fr: 'Téléversement', es: 'Subida', ar: 'الرفع' },
    'Ping': { en: 'Ping', fr: 'Ping', es: 'Ping', ar: 'زمن الاستجابة' },
    'Jitter': { en: 'Jitter', fr: 'Gigue', es: 'Fluctuación', ar: 'التذبذب' },
    'Analyzing...': { en: 'Analyzing...', fr: 'Analyse en cours...', es: 'Analizando...', ar: 'جاري التحليل...' },
    'Testing...': { en: 'Testing...', fr: 'Test en cours...', es: 'Probando...', ar: 'جاري الاختبار...' },
    'Unknown ISP': { en: 'Unknown ISP', fr: 'FAI inconnu', es: 'Proveedor desconocido', ar: 'مزود خدمة غير معروف' },
    'Unknown Location': { en: 'Unknown Location', fr: 'Localisation inconnue', es: 'Ubicación desconocida', ar: 'موقع غير معروف' },
    'Unknown Server': { en: 'Unknown Server', fr: 'Serveur inconnu', es: 'Servidor desconocido', ar: 'خادم غير معروف' },
    'Initializing...': { en: 'Initializing...', fr: 'Initialisation...', es: 'Inicializando...', ar: 'جاري التهيئة...' },
    'Ping Phase': { en: 'Ping Phase', fr: 'Phase de ping', es: 'Fase de ping', ar: 'مرحلة قياس الاستجابة' },
    'Download Phase': { en: 'Download Phase', fr: 'Phase de téléchargement', es: 'Fase de descarga', ar: 'مرحلة قياس التحميل' },
    'Stabilizing Download...': { en: 'Stabilizing Download...', fr: 'Stabilisation du téléchargement...', es: 'Estabilizando descarga...', ar: 'تثبيت قياس التحميل...' },
    'Upload Phase': { en: 'Upload Phase', fr: 'Phase de téléversement', es: 'Fase de subida', ar: 'مرحلة قياس الرفع' },
    'Stabilizing Upload...': { en: 'Stabilizing Upload...', fr: 'Stabilisation du téléversement...', es: 'Estabilizando subida...', ar: 'تثبيت قياس الرفع...' },
    'Final Result': { en: 'Final Result', fr: 'Résultat final', es: 'Resultado final', ar: 'النتيجة النهائية' },
    'Excellent': { en: 'Excellent', fr: 'Excellent', es: 'Excelente', ar: 'ممتاز' },
    'Good': { en: 'Good', fr: 'Bon', es: 'Bueno', ar: 'جيد' },
    'Fair': { en: 'Fair', fr: 'Moyen', es: 'Aceptable', ar: 'متوسط' },
    'Poor': { en: 'Poor', fr: 'Faible', es: 'Bajo', ar: 'ضعيف' },
    'Moderate': { en: 'Moderate', fr: 'Modéré', es: 'Moderado', ar: 'معتدل' },
    'Low': { en: 'Low', fr: 'Faible', es: 'Bajo', ar: 'منخفض' },
    'High': { en: 'High', fr: 'Élevé', es: 'Alto', ar: 'مرتفع' },
    'Detecting...': { en: 'Detecting...', fr: 'Détection...', es: 'Detectando...', ar: 'جاري الكشف...' },
    'Real-time network diagnostic, bandwidth speeds, latency, and performance telemetry.': { en: 'Real-time network diagnostic, bandwidth speeds, latency, and performance telemetry.', fr: 'Diagnostic réseau en temps réel, vitesses de bande passante, latence et télémétrie des performances.', es: 'Diagnóstico de red en tiempo real, velocidades de ancho de banda, latencia y telemetría de rendimiento.', ar: 'تشخيص مباشر للشبكة، سرعات النقل، زمن الاستجابة، وتيليمتري الأداء الفوري.' },

    'Free': { en: 'Free', fr: 'Gratuit', es: 'Gratis', ar: 'مجاني' },
    'Syncing Data...': { en: 'Syncing Data...', fr: 'Synchronisation des données...', es: 'Sincronizando datos...', ar: 'جاري مزامنة البيانات...' },
    'No Upcoming Games Found': { en: 'No Upcoming Games Found', fr: 'Aucun jeu à venir trouvé', es: 'No se encontraron juegos próximos', ar: 'لم يتم العثور على ألعاب قادمة' },
    'Backend Mismatch': { en: 'Backend Mismatch', fr: 'Incohérence du backend', es: 'Incoincidencia del backend', ar: 'عدم تطابق الخلفية' },
    'Invalid API response.': { en: 'Invalid API response.', fr: 'Réponse API invalide.', es: 'Respuesta de API no válida.', ar: 'استجابة API غير صالحة.' },
    'upcoming tab not found.': { en: 'upcoming tab not found.', fr: 'onglet à venir introuvable.', es: 'pestaña próximamente no encontrada.', ar: 'علامة تبويب القادمة غير موجودة.' },


    'Most Popular Repacks': { en: 'Most Popular Repacks', fr: 'Repacks les plus populaires', es: 'Repacks más populares', ar: 'الأكثر شعبية' },
    'Top community favorites this year': { en: 'Top community favorites this year', fr: 'Favoris de la communauté cette année', es: 'Favoritos de la comunidad este año', ar: 'الألعاب المفضلة للمجتمع هذا العام' },
    'Vice City Edition': { en: 'Vice City Edition', fr: 'Édition Vice City', es: 'Edición Vice City', ar: 'إصدار فايس سيتي' },
    'Leonida Vault': { en: 'Leonida Vault', fr: 'Coffre Leonida', es: 'Bóveda Leonida', ar: 'خزينة ليونيدا' },
    'All Repackers': { en: 'All Repackers', fr: 'Tous les Repackers', es: 'Todos los Repackers', ar: 'كافة الموزعين' },
    'FitGirl Repacks': { en: 'FitGirl Repacks', fr: 'Repacks FitGirl', es: 'Repacks FitGirl', ar: 'نسخ فيتجيرل' },
    'Hypervisor HV': { en: 'Hypervisor HV', fr: 'Hyperviseur HV', es: 'Hipervisor HV', ar: 'إصدارات الهايبرفايزر' },
    'Favorites Only': { en: 'Favorites Only', fr: 'Favoris Uniquement', es: 'Solo Favoritos', ar: 'المفضلة فقط' },
    'Search popular repacks...': { en: 'Search popular repacks...', fr: 'Rechercher des repacks...', es: 'Buscar repacks populares...', ar: 'ابحث في أشهر الألعاب المضغوطة...' },
    'Sort by': { en: 'Sort by', fr: 'Trier par', es: 'Ordenar por', ar: 'ترتيب حسب' },
    'Top Rank': { en: 'Top Rank', fr: 'Meilleur Rang', es: 'Mejor Puesto', ar: 'الأعلى رتبة' },
    'Smallest Size': { en: 'Smallest Size', fr: 'Plus Petite Taille', es: 'Menor Tamaño', ar: 'الأصغر حجماً' },
    'Name A-Z': { en: 'Name A-Z', fr: 'Nom A-Z', es: 'Nombre A-Z', ar: 'الاسم أ-ي' },
    'Cinematic Deck': { en: 'Cinematic Deck', fr: 'Carrousel Cinéma', es: 'Carrusel Cinemático', ar: 'عرض سينمائي' },
    'Grid View': { en: 'Grid View', fr: 'Vue Grille', es: 'Vista de Cuadrícula', ar: 'عرض الشبكة' },
    'Quick Peek': { en: 'Quick Peek', fr: 'Aperçu Rapide', es: 'Vista Rápida', ar: 'معاينة سريعة' },
    'Savings': { en: 'Savings', fr: 'Économie', es: 'Ahorro', ar: 'توفير المساحة' },
    'Original': { en: 'Original', fr: 'Original', es: 'Original', ar: 'الحجم الأصلي' },
    'Repack': { en: 'Repack', fr: 'Repack', es: 'Repack', ar: 'حجم النسخة' },
    'Copy Magnet / Link': { en: 'Copy Magnet / Link', fr: 'Copier Magnet / Lien', es: 'Copiar Magnet / Enlace', ar: 'نسخ رابط الماغنت' },
    'Link Copied!': { en: 'Link Copied!', fr: 'Lien copié !', es: '¡Enlace copiado!', ar: 'تم نسخ الرابط!' },
    'Added to Favorites': { en: 'Added to Favorites', fr: 'Ajouté aux favoris', es: 'Añadido a favoritos', ar: 'تمت الإضافة للمفضلة' },
    'Removed from Favorites': { en: 'Removed from Favorites', fr: 'Retiré des favoris', es: 'Eliminado de favoritos', ar: 'تم الحذف من المفضلة' },
    'Sound FX': { en: 'Sound FX', fr: 'Effets Sonores', es: 'Efectos de Sonido', ar: 'مؤثرات صوتية' },
    'All Repacks in Vault': { en: 'All Repacks in Vault', fr: 'Tous les Repacks du Coffre', es: 'Todos los Repacks de la Bóveda', ar: 'جميع الألعاب في الخزينة' },
    'Explore the most compressed, highly verified game releases of the year.': { en: 'Explore the most compressed, highly verified game releases of the year.', fr: 'Découvrez les versions de jeux les plus compressées et hautement vérifiées de l\'année.', es: 'Explora los lanzamientos de juegos más comprimidos y verificados del año.', ar: 'استكشف ألعاب الحاسوب الأكثر ضغطاً والمفحوصة بالكامل بأعلى جودة هذا العام.' },
    'Download Repack': { en: 'Download Repack', fr: 'Télécharger le Repack', es: 'Descargar Repack', ar: 'تحميل النسخة' },
    'No matching repacks found': { en: 'No matching repacks found', fr: 'Aucun repack correspondant trouvé', es: 'No se encontraron repacks coincidentes', ar: 'لم يتم العثور على ألعاب مطابقة' },
    'Try clearing your search query or choosing another filter.': { en: 'Try clearing your search query or choosing another filter.', fr: 'Essayez d\'effacer votre recherche ou de choisir un autre filtre.', es: 'Intenta borrar tu búsqueda o elegir otro filtro.', ar: 'جرّب مسح نص البحث أو اختيار فلتر آخر.' },
    'Close Preview': { en: 'Close Preview', fr: 'Fermer l\'aperçu', es: 'Cerrar vista previa', ar: 'إغلاق المعاينة' },
    'Close Vault': { en: 'Close Vault', fr: 'Fermer le coffre', es: 'Cerrar bóveda', ar: 'إغلاق الخزينة' },
    'Previous Repack': { en: 'Previous Repack', fr: 'Repack précédent', es: 'Repack anterior', ar: 'اللعبة السابقة' },
    'Next Repack': { en: 'Next Repack', fr: 'Repack suivant', es: 'Repack siguiente', ar: 'اللعبة التالية' },
    'Swipe for more': { en: 'Swipe for more', fr: 'Glisser pour plus', es: 'Deslizar para más', ar: 'اسحب للمزيد' },
    'All Top': { en: 'All Top', fr: 'Tous les', es: 'Todos los', ar: 'أفضل' },
    'Games': { en: 'Games', fr: 'Jeux', es: 'Juegos', ar: 'ألعاب' },
    'Tools': { en: 'Tools', fr: 'Outils', es: 'Herramientas', ar: 'الأدوات' },
    'GTA 6 Official Intel': { en: 'GTA 6 Official Intel', fr: 'Infos Officielles GTA 6', es: 'Información Oficial GTA 6', ar: 'المعلومات الرسمية لـ GTA 6' },
    'Release Countdown': { en: 'Release Countdown', fr: 'Compte à Rebours de Sortie', es: 'Cuenta Regresiva de Lanzamiento', ar: 'العد التنازلي للإطلاق' },
    'PS5 / Xbox Series X|S': { en: 'PS5 / Xbox Series X|S', fr: 'PS5 / Xbox Series X|S', es: 'PS5 / Xbox Series X|S', ar: 'PS5 / Xbox Series X|S' },
    'Pre-Load Start Date': { en: 'Pre-Load Start Date', fr: 'Date de Début du Préchargement', es: 'Fecha de Inicio de Precarga', ar: 'موعد بدء التحميل المسبق' },
    'PC Official Date': { en: 'PC Official Date', fr: 'Date Officielle PC', es: 'Fecha Oficial PC', ar: 'موعد إطلاق الحاسوب' },
    'November 19, 2026': { en: 'November 19, 2026', fr: '19 Novembre 2026', es: '19 de Noviembre de 2026', ar: '19 نوفمبر 2026' },
    'November 10, 2026': { en: 'November 10, 2026', fr: '10 Novembre 2026', es: '10 de Noviembre de 2026', ar: '10 نوفمبر 2026' },
    'Not officially confirmed by Rockstar Games yet': { en: 'Not officially confirmed by Rockstar Games yet', fr: 'Pas encore officiellement confirmé par Rockstar Games', es: 'Aún no confirmado oficialmente por Rockstar Games', ar: 'لم يتم التأكيد رسمياً من قِبل روكستار جيمز حتى الآن' },
    'Days': { en: 'Days', fr: 'Jours', es: 'Días', ar: 'أيام' },
    'Hours': { en: 'Hours', fr: 'Heures', es: 'Horas', ar: 'ساعات' },
    'Minutes': { en: 'Minutes', fr: 'Minutes', es: 'Minutos', ar: 'دقائق' },
    'Seconds': { en: 'Seconds', fr: 'Secondes', es: 'Segundos', ar: 'ثوانٍ' },
    'Vice City Crew': { en: 'Vice City Crew', fr: 'Équipe Vice City', es: 'Banda Vice City', ar: 'طاقم فايس سيتي' },
    'Special Squad Edition': { en: 'Special Squad Edition', fr: 'Édition Spéciale Équipe', es: 'Edición Escuadrón Especial', ar: 'إصدار الطاقم الخاص' },
    'SEE MORE GAMES': { en: 'SEE MORE GAMES', fr: 'VOIR PLUS DE JEUX', es: 'VER MÁS JUEGOS', ar: 'عرض المزيد من الألعاب' },
    'Positive': { en: 'Positive', fr: 'Positif', es: 'Positivo', ar: 'إيجابي' },
    'Mixed': { en: 'Mixed', fr: 'Mixte', es: 'Mixto', ar: 'مختلط' },
    'Negative': { en: 'Negative', fr: 'Négatif', es: 'Negativo', ar: 'سلبي' },
    'Release Date': { en: 'Release Date', fr: 'Date de sortie', es: 'Fecha de lanzamiento', ar: 'تاريخ الإصدار' },
    'Size': { en: 'Size', fr: 'Taille', es: 'Tamaño', ar: 'الحجم' },
    'Description': { en: 'Description', fr: 'Description', es: 'Descripción', ar: 'الوصف' },
    'Requirements': { en: 'Requirements', fr: 'Configuration', es: 'Requisitos', ar: 'متطلبات التشغيل' },
    'Installation Steps': { en: 'Installation Steps', fr: 'Étapes d\'installation', es: 'Pasos de instalación', ar: 'خطوات التثبيت' },
    'Screenshots': { en: 'Screenshots', fr: 'Captures d\'écran', es: 'Capturas de pantalla', ar: 'صور من اللعبة' },
    'Similar Items': { en: 'Similar Items', fr: 'Articles similaires', es: 'Artículos similares', ar: 'عناصر مشابهة' },
    'Information': { en: 'Information', fr: 'Information', es: 'Información', ar: 'معلومات' },
    'Required': { en: 'Required', fr: 'Requis', es: 'Requerido', ar: 'مطلوب' },
    'Links': { en: 'Links', fr: 'Liens', es: 'Enlaces', ar: 'الروابط' },
    'Mirrors': { en: 'Mirrors', fr: 'Miroirs', es: 'Espejos', ar: 'روابط بديلة' },


    'No Data Found': { en: 'No Data Found', fr: 'Aucune donnée trouvée', es: 'No se encontraron datos', ar: 'لا توجد بيانات' },
    'Try adjusting your search or category.': { en: 'Try adjusting your search or category.', fr: 'Essayez d\'ajuster votre recherche ou catégorie.', es: 'Intente ajustar su búsqueda o categoría.', ar: 'حاول تعديل البحث أو الفئة.' },


    'Request Item': { en: 'Request Item', fr: 'Demander un élément', es: 'Solicitar artículo', ar: 'طلب عنصر' },
    'Request a game or tool not listed here': { en: 'Request a game or tool not listed here', fr: 'Demander un jeu ou un outil non répertorié ici', es: 'Solicitar un juego no listado', ar: 'طلب لعبة أو أداة غير مدرجة هنا' },
    'Global System Filter': { en: 'Global System Filter', fr: 'Filtre Système Global', es: 'Filtro de Sistema Global', ar: 'فحص متطلبات التشغيل' },
    'Enable Filter': { en: 'Enable Filter', fr: 'Activer le filtre', es: 'Habilitar filtro', ar: 'تفعيل الفلتر' },
    'SEARCH': { en: 'SEARCH', fr: 'RECHERCHE', es: 'BUSCAR', ar: 'البحث عن' },
    'SAVEGAMES': { en: 'SAVEGAMES', fr: 'SAUVEGARDES', es: 'PARTIDAS GUARDADAS', ar: 'ملفات الحفظ' },
    'PAGE': { en: 'PAGE', fr: 'PAGE', es: 'PÁGINA', ar: 'الصفحة' },
    'OF': { en: 'OF', fr: 'SUR', es: 'DE', ar: 'من' },


    'Copy Password': { en: 'Copy Password', fr: 'Copier le mot de passe', es: 'Copiar Contraseña', ar: 'نسخ كلمة المرور' },
    'Copy Download Link': { en: 'Copy Download Link', fr: 'Copier le lien', es: 'Copiar enlace', ar: 'نسخ رابط التحميل' },


    'Transmitting...': { en: 'Transmitting...', fr: 'Transmission...', es: 'Transmitiendo...', ar: 'جاري الإرسال...' },
    'Send Request': { en: 'Send Request', fr: 'Envoyer la demande', es: 'Enviar solicitud', ar: 'إرسال الطلب' },


    'Unknown date': { en: 'Unknown date', fr: 'Date inconnue', es: 'Fecha desconocida', ar: 'تاريخ غير معروف' },
    'Just now': { en: 'Just now', fr: 'À l\'instant', es: 'Justo ahora', ar: 'الآن' },
    's ago': { en: 's ago', fr: 's', es: 's', ar: 'ث' },
    'm ago': { en: 'm ago', fr: 'm', es: 'm', ar: 'د' },
    'h ago': { en: 'h ago', fr: 'h', es: 'h', ar: 'س' },
    'd ago': { en: 'd ago', fr: 'd', es: 'd', ar: 'ي' },


    'GENRES': { en: 'GENRES', fr: 'GENRES', es: 'GÉNEROS', ar: 'الأنواع' },
    'Featured Genres': { en: 'Featured Genres', fr: 'Genres en vedette', es: 'Géneros destacados', ar: 'الأنواع المميزة' },
    'Curated categories from your navigation menu.': { en: 'Curated categories from your navigation menu.', fr: 'Catégories sélectionnées à partir de votre menu de navigation.', es: 'Categorías seleccionadas de su menú de navegación.', ar: 'الفئات المنسقة من قائمة التنقل الخاصة بك.' },


    'Script Error': { en: 'Script Error', fr: 'Erreur de script', es: 'Error de script', ar: 'خطأ في السكربت' },
    'Show All': { en: 'Show All', fr: 'Tout afficher', es: 'Mostrar todo', ar: 'عرض الكل' },
    'Show Less': { en: 'Show Less', fr: 'Afficher moins', es: 'Mostrar menos', ar: 'عرض أقل' },


    'Secret': { en: 'Secret', fr: 'Secret', es: 'Secreto', ar: 'سري' },
    'Area': { en: 'Area', fr: 'Zone', es: 'Área', ar: 'المنطقة' },
    'Everything you need, from games to tools, collected from trusted sources and presented in a clean experience ad-free.': { en: 'Everything you need, from games to tools, collected from trusted sources and presented in a clean experience ad-free.', fr: 'Tout ce dont vous avez besoin, des jeux aux outils, collecté à partir de sources fiables et présenté dans une expérience propre et sans publicité.', es: 'Todo lo que necesitas, desde juegos hasta herramientas, recopilado de fuentes confiables y presentado en una experiencia limpia y sin anuncios.', ar: 'كل ما تحتاجه، من الألعاب إلى الأدوات، تم جمعه من مصادر موثوقة وتم تقديمه في تجربة نظيفة وخالية من الإعلانات.' },
    'Free Accounts': { en: 'Free Accounts', fr: 'Comptes Gratuits', es: 'Cuentas Gratis', ar: 'حسابات مجانية' },
    'Master Gift': { en: 'Master Gift', fr: 'Cadeau Master', es: 'Regalo Maestro', ar: 'هدايا مميزة' },
    'Join Community': { en: 'Join Community', fr: 'Rejoindre la Communauté', es: 'Unirse a la Comunidad', ar: 'انضم لمجتمعنا' },
    'Channel': { en: 'Channel', fr: 'Canal', es: 'Canal', ar: 'القناة' },
    'Support Us': { en: 'Support Us', fr: 'Soutenez-nous', es: 'Apóyanos', ar: 'ادعمنا' },
    'RELEASES': { en: 'RELEASES', fr: 'SORTIES', es: 'LANZAMIENTOS', ar: 'الإصدارات' },
    'No upcoming': { en: 'No upcoming', fr: 'Aucun(e) à venir', es: 'No hay próximos', ar: 'لا يوجد قادمة' },
    'listed.': { en: 'listed.', fr: 'listé.', es: 'listado.', ar: 'مدرجة.' },
    'game': { en: 'game', fr: 'jeu', es: 'juego', ar: 'لعبة' },
    'hypervisor': { en: 'hypervisor', fr: 'hyperviseur', es: 'hipervisor', ar: 'هايبرفايزر' },
    'steamtools': { en: 'steamtools', fr: 'outils steam', es: 'herramientas steam', ar: 'أدوات ستيم' },
    'tools': { en: 'tools', fr: 'outils', es: 'herramientas', ar: 'أدوات' },
    'savegames': { en: 'savegames', fr: 'sauvegardes', es: 'partidas guardadas', ar: 'ملفات الحفظ' },

    'Recent': { en: 'Recent', fr: 'Récent', es: 'Reciente', ar: 'الأحدث' },
    'Products': { en: 'Products', fr: 'Produits', es: 'Productos', ar: 'المنتجات' },
    'Curating Recent Products...': { en: 'Curating Recent Products...', fr: 'Préparation des produits récents...', es: 'Curando productos recientes...', ar: 'جاري تنسيق المنتجات الأحدث...' },

    'Back': { en: 'Back', fr: 'Retour', es: 'Volver', ar: 'رجوع' },
    'Personal Finance Dashboard': { en: 'Personal Finance Dashboard', fr: 'Tableau de bord des finances personnelles', es: 'Panel de finanzas personales', ar: 'لوحة تحكم التمويل الشخصي' },
    'Total Balance': { en: 'Total Balance', fr: 'Solde total', es: 'Saldo Total', ar: 'الرصيد الإجمالي' },
    'Monthly Income': { en: 'Monthly Income', fr: 'Revenu mensuel', es: 'Ingreso mensual', ar: 'الدخل الشهري' },
    'Monthly Expenses': { en: 'Monthly Expenses', fr: 'Dépenses mensuelles', es: 'Gastos mensuales', ar: 'المصروفات الشهرية' },
    'Savings Goal': { en: 'Savings Goal', fr: 'Objectif d\'épargne', es: 'Meta de ahorro', ar: 'هدف الادخار' },
    'Recent Transactions': { en: 'Recent Transactions', fr: 'Transactions récentes', es: 'Transacciones recientes', ar: 'المعاملات الأخيرة' },
    'Date': { en: 'Date', fr: 'Date', es: 'Fecha', ar: 'التاريخ' },
    'Category': { en: 'Category', fr: 'Catégorie', es: 'Categoría', ar: 'الفئة' },
    'Amount': { en: 'Amount', fr: 'Montant', es: 'Monto', ar: 'المبلغ' },
    'SecretArea Development Roadmap': { en: 'SecretArea Development Roadmap', fr: 'Feuille de route de développement SecretArea', es: 'Hoja de ruta de desarrollo SecretArea', ar: 'خارطة طريق تطوير SecretArea' },
    'Explore the tools, frameworks, and skills driving our ecosystem.': { en: 'Explore the tools, frameworks, and skills driving our ecosystem.', fr: 'Explorez les outils, frameworks et compétences qui animent notre écosystème.', es: 'Explore las herramientas, marcos y habilidades que impulsan nuestro ecosistema.', ar: 'استكشف الأدوات وأطر العمل والمهارات التي تدفع منظومتنا البيئية.' },
    'Select a Category': { en: 'Select a Category', fr: 'Sélectionnez une catégorie', es: 'Seleccione una categoría', ar: 'اختر فئة' },

    'Secret Area': { en: 'Secret Area', fr: 'Zone Secrète', es: 'Área Secreta', ar: 'المنطقة السرية' },
    'Personal Space': { en: 'Personal Space', fr: 'Espace Personnel', es: 'Espacio Personal', ar: 'المساحة الشخصية' },
    'Roadmap': { en: 'Roadmap', fr: 'Feuille de route', es: 'Hoja de ruta', ar: 'خارطة الطريق' },

    'Welcome to the Secret Area': { en: 'Welcome to the Secret Area', fr: 'Bienvenue dans la zone secrète', es: 'Bienvenido al Área Secreta', ar: 'مرحبًا بك في المنطقة السرية' },
    'Here you can find all the hidden gems and exclusive content.': { en: 'Here you can find all the hidden gems and exclusive content.', fr: 'Ici, vous pouvez trouver tous les joyaux cachés et contenus exclusifs.', es: 'Aquí puedes encontrar todas las joyas ocultas y contenido exclusivo.', ar: 'هنا يمكنك العثور على جميع الجواهر الخفية والمحتوى الحصري.' },
    'Enter Access Code': { en: 'Enter Access Code', fr: 'Entrez le code d\'accès', es: 'Ingrese el código de acceso', ar: 'أدخل رمز الوصول' },
    'Unlock': { en: 'Unlock', fr: 'Déverrouiller', es: 'Desbloquear', ar: 'فتح' },
    'All Profiles': { en: 'All Profiles', fr: 'Tous les profils', es: 'Todos los perfiles', ar: 'جميع الملفات الشخصية' },
    'Explore Companies': { en: 'Explore Companies', fr: 'Explorer les entreprises', es: 'Explorar empresas', ar: 'اكتشف الشركات' },
    'Explore Game Studios': { en: 'Explore Game Studios', fr: 'Explorer les studios de jeux', es: 'Explorar estudios de juegos', ar: 'اكتشف استوديوهات الألعاب' },
    'Discover amazing teams behind your favorite experiences.': { en: 'Discover amazing teams behind your favorite experiences.', fr: 'Découvrez des équipes incroyables derrière vos expériences préférées.', es: 'Descubre equipos increíbles detrás de tus experiencias favoritas.', ar: 'اكتشف الفرق الرائعة وراء تجاربك المفضلة.' },

    // English (Default), fransh, spain, arabic
    'Back to Dashboard': { en: 'Back to Dashboard', fr: 'Retour au tableau de bord', es: 'Volver al panel', ar: 'العودة إلى لوحة القيادة' },
    'Total Games': { en: 'Total Games', fr: 'Jeux totaux', es: 'Juegos totales', ar: 'إجمالي الألعاب' },
    'Scroll For Updates': { en: 'Scroll For Updates', fr: 'Faites défiler pour les mises à jour', es: 'Desplácese para ver actualizaciones', ar: 'قم بالتمرير للحصول على التحديثات' },
    'Dive into the best': { en: 'Dive into the best', fr: 'Plongez dans les meilleurs', es: 'Sumérgete en los mejores', ar: 'اغص في أفضل' },
    'games available. Explore, download, and enjoy hand-picked titles!': { en: 'games available. Explore, download, and enjoy hand-picked titles!', fr: 'jeux disponibles. Explorez, téléchargez et profitez de titres triés sur le volet !', es: 'juegos disponibles. ¡Explora, descarga y disfruta de títulos seleccionados a mano!', ar: 'الألعاب المتاحة. استكشف وحمل واستمتع بالعناوين المختارة بعناية!' },
    'GAMES': { en: 'GAMES', fr: 'JEUX', es: 'JUEGOS', ar: 'ألعاب' },
    'SecretArea': { en: 'SecretArea', fr: 'SecretArea', es: 'SecretArea', ar: 'المنطقة السرية' },
    'Internet For Everyone': { en: 'Internet For Everyone', fr: 'Internet pour tous', es: 'Internet para todos', ar: 'إنترنت للجميع' },
    'Made in Morocco': { en: 'Made in Morocco 🇲🇦', fr: 'Fabriqué au Maroc 🇲🇦', es: 'Hecho en Marruecos 🇲🇦', ar: 'صنع في المغرب 🇲🇦' },
    'Solidarity with Palestine': { en: 'Solidarity with Palestine 🇵🇸', fr: 'Solidarité avec la Palestine 🇵🇸', es: 'Solidaridad con Palestina 🇵🇸', ar: 'تضامن مع فلسطين 🇵🇸' },
    'Discover a random game': { en: 'Discover a random game', fr: 'Découvrir un jeu au hasard', es: 'Descubrir un juego aleatorio', ar: 'اكتشف لعبة عشوائية' },
    'Lucky Game Wheel': { en: 'Lucky Game Wheel', fr: 'Roue Chanceuse de Jeux', es: 'Rueda de la Suerte', ar: 'عجلة الألعاب المحظوظة' },
    'Spin to Play': { en: 'Spin to Play', fr: 'Tourner pour Jouer', es: 'Gira para Jugar', ar: 'أدر العجلة للعب' },
    'Spin Wheel': { en: 'Spin Wheel', fr: 'Tourner la roue', es: 'Girar la rueda', ar: 'تدوير العجلة' },
    'Spin The Wheel': { en: 'Spin The Wheel', fr: 'Tourner la roue', es: 'Girar la rueda', ar: 'تدوير عجلة الحظ' },
    'Spin Again': { en: 'Spin Again', fr: 'Tourner à nouveau', es: 'Girar de nuevo', ar: 'تدوير مجدداً' },
    'Your Lucky Pick': { en: 'Your Lucky Pick', fr: 'Votre tirage chanceux', es: 'Tu elección de la suerte', ar: 'اختيارك المحظوظ' },
    'View Game Details': { en: 'View Game Details', fr: 'Voir les détails du jeu', es: 'Ver detalles del juego', ar: 'عرض تفاصيل اللعبة' },
    'Skip Animation': { en: 'Skip Animation', fr: 'Passer l\'animation', es: 'Saltar animación', ar: 'تخطي السحب' },
    'Rolling Reel': { en: 'Rolling Reel', fr: 'Roulette de tirage', es: 'Carrete en giro', ar: 'شريط السحب السريع' },
    'Target': { en: 'Target', fr: 'Cible', es: 'Objetivo', ar: 'الهدف' },
    'Rolling...': { en: 'Rolling...', fr: 'Tirage en cours...', es: 'Girando...', ar: 'جارٍ السحب...' },
    'Rolling the lucky wheel for your next adventure...': { en: 'Rolling the lucky wheel for your next adventure...', fr: 'Tirage au sort de votre prochaine aventure...', es: '¡Girando la rueda para tu próxima gran aventura!', ar: 'جارٍ تدوير عجلة الحظ لاختيار مغامرتك القادمة...' },
    'Winner Chosen! Ready to jump in?': { en: 'Winner Chosen! Ready to jump in?', fr: 'Jeu sélectionné ! Prêt à jouer ?', es: '¡Juego elegido! ¿Listo para jugar?', ar: 'تم تحديد اللعبة الفائزة! هل أنت جاهز للانطلاق؟' },
    'Spin the wheel to discover an epic title!': { en: 'Spin the wheel to discover an epic title!', fr: 'Tournez la roue pour découvrir un jeu épique !', es: '¡Gira la rueda para descubrir un título legendario!', ar: 'قم بتدوير العجلة لاكتشاف لعبة ملحمية جديدة!' },
    'Mute Sound': { en: 'Mute Sound', fr: 'Couper le son', es: 'Silenciar sonido', ar: 'كتم الصوت' },
    'Unmute Sound': { en: 'Unmute Sound', fr: 'Activer le son', es: 'Activar sonido', ar: 'تشغيل الصوت' },
    'Featured': { en: 'Featured', fr: 'En vedette', es: 'Destacado', ar: 'مميز' },

    'ALL': {"en":"ALL","fr":"TOUT","es":"TODO","ar":"الكل"},
    'GAME': {"en":"GAME","fr":"JEU","es":"JUEGO","ar":"لعبة"},
    'HYPERVISOR': {"en":"HYPERVISOR","fr":"HYPERVISEUR","es":"HIPERVISOR","ar":"هايبرفايزر"},
    'STEAMTOOLS': {"en":"STEAMTOOLS","fr":"OUTILS STEAM","es":"HERRAMIENTAS STEAM","ar":"أدوات ستيم"},
    'ARCHITECT': {"en":"ARCHITECT","fr":"ARCHITECTE","es":"ARQUITECTO","ar":"مهندس"},
    'EXTRA': {"en":"EXTRA","fr":"EXTRA","es":"EXTRA","ar":"إضافي"},
    'UPCOMING': {"en":"UPCOMING","fr":"À VENIR","es":"PRÓXIMO","ar":"قادم"},
    'Access the Area': {"en":"Access the Area","fr":"Accéder à la Zone","es":"Acceder al Área","ar":"الدخول إلى المنطقة"},
    'Total Items': {"en":"Total Items","fr":"Articles Totaux","es":"Artículos Totales","ar":"إجمالي العناصر"},
    'Filter by': {"en":"Filter by","fr":"Filtrer par","es":"Filtrar por","ar":"تصفية حسب"},
    'Search': {"en":"Search","fr":"Recherche","es":"Buscar","ar":"بحث"},
    'Search...': {"en":"Search...","fr":"Recherche...","es":"Buscar...","ar":"بحث..."},
    'Platform': {"en":"Platform","fr":"Plateforme","es":"Plataforma","ar":"المنصة"},
    'Added on': {"en":"Added on","fr":"Ajouté le","es":"Añadido el","ar":"تمت الإضافة في"},
    'Version': {"en":"Version","fr":"Version","es":"Versión","ar":"الإصدار"},
    'Play': {"en":"Play","fr":"Jouer","es":"Jugar","ar":"العب"},
    'Close': {"en":"Close","fr":"Fermer","es":"Cerrar","ar":"إغلاق"},
    'Copied': {"en":"Copied","fr":"Copié","es":"Copiado","ar":"تم النسخ"},
    'Copy': {"en":"Copy","fr":"Copier","es":"Copiar","ar":"نسخ"},
    'Latest Intel': {"en":"Recent products","fr":"Produits récents","es":"Productos recientes","ar":"أحدث المنتجات"},
    'Recent products': {"en":"Recent products","fr":"Produits récents","es":"Productos recientes","ar":"أحدث المنتجات"},
    'Live catalog additions, versions & changelogs': {"en":"Live catalog additions, versions & changelogs","fr":"Ajouts au catalogue en direct, versions et journaux","es":"Novedades del catálogo en vivo, versiones y cambios","ar":"إضافات الكتالوج المباشرة والإصدارات وسجلات التغيير"},
    'Search recent products...': {"en":"Search recent products...","fr":"Rechercher des produits récents...","es":"Buscar productos recientes...","ar":"البحث في أحدث المنتجات..."},
    'All Types': {"en":"All Types","fr":"Tous types","es":"Todos los tipos","ar":"جميع الأنواع"},
    'New Arrivals': {"en":"New Arrivals","fr":"Nouveautés","es":"Novedades","ar":"وصل حديثاً"},
    'Updates': {"en":"Updates","fr":"Mises à jour","es":"Actualizaciones","ar":"تحديثات"},
    'View in Catalog': {"en":"View in Catalog","fr":"Voir dans le catalogue","es":"Ver en el catálogo","ar":"عرض في الكتالوج"},
    'No recent products found': {"en":"No recent products found","fr":"Aucun produit récent trouvé","es":"No se encontraron productos recientes","ar":"لم يتم العثور على منتجات حديثة"},
    'New arrivals and version updates will appear here in real-time.': {"en":"New arrivals and version updates will appear here in real-time.","fr":"Les nouveautés et mises à jour apparaîtront ici en temps réel.","es":"Las novedades y actualizaciones aparecerán aquí en tiempo real.","ar":"ستظهر المنتجات الجديدة وتحديثات الإصدارات هنا في الوقت الفعلي."},
    'records verified': {"en":"records verified","fr":"enregistrements vérifiés","es":"registros verificados","ar":"عناصر تم التحقق منها"},
    'Live Feed': {"en":"Live Feed","fr":"Flux en direct","es":"Feed en vivo","ar":"بث مباشر"},
    'Clear filter': {"en":"Clear filter","fr":"Effacer le filtre","es":"Borrar filtro","ar":"مسح التصفية"},
    'Clear filters': {"en":"Clear filters","fr":"Effacer les filtres","es":"Borrar filtros","ar":"مسح التصفية"},
    'Try adjusting your filter or search query.': {"en":"Try adjusting your filter or search query.","fr":"Essayez d'ajuster votre filtre ou votre recherche.","es":"Prueba ajustando tu filtro o búsqueda.","ar":"حاول تعديل التصفية أو مصطلح البحث."},
    'SaveGame': {"en":"SaveGame","fr":"Sauvegarde","es":"Guardado","ar":"ملفات الحفظ"},
    'Hypervisor': {"en":"Hypervisor","fr":"Hyperviseur","es":"Hipervisor","ar":"الهايبرفايزر"},
    'Live Changelog Feed': {"en":"Live Changelog Feed","fr":"Flux de Modifications en Direct","es":"Feed de Cambios en Vivo","ar":"تغذية سجل التغييرات المباشر"},
    'No items found.': {"en":"No items found.","fr":"Aucun article trouvé.","es":"No se encontraron artículos.","ar":"لم يتم العثور على عناصر."},

    'Disclaimer': {"en":"Disclaimer","fr":"Avertissement","es":"Descargo de responsabilidad","ar":"إخلاء المسؤولية"},
    'Products & More': {"en":"Products & More","fr":"Produits et plus","es":"Productos y más","ar":"منتجات والمزيد"},
    'Home': {"en":"Home","fr":"Accueil","es":"Inicio","ar":"الرئيسية"},

    'Accept & Continue': {"en":"Accept & Continue","fr":"Accepter et Continuer","es":"Aceptar y Continuar","ar":"قبول ومتابعة"},
    'Decline': {"en":"Decline","fr":"Refuser","es":"Rechazar","ar":"رفض"},
    'Educational Purpose Only': {"en":"Educational Purpose Only","fr":"À des fins éducatives uniquement","es":"Solo con fines educativos","ar":"للأغراض التعليمية فقط"},
    'Security Research': {"en":"Security Research","fr":"Recherche en Sécurité","es":"Investigación de Seguridad","ar":"أبحاث الأمن"},
    'No Warranty': {"en":"No Warranty","fr":"Aucune Garantie","es":"Sin Garantía","ar":"لا توجد ضمانات"},
    'User Responsibility': {"en":"User Responsibility","fr":"Responsabilité de l'utilisateur","es":"Responsabilidad del Usuario","ar":"مسؤولية المستخدم"},

    'Password': {"en":"Password","fr":"Mot de passe","es":"Contraseña","ar":"كلمة المرور"},
    'Username': {"en":"Username","fr":"Nom d'utilisateur","es":"Nombre de usuario","ar":"اسم المستخدم"},
    'Available': {"en":"Available","fr":"Disponible","es":"Disponible","ar":"متاح"},
    'Loading': {"en":"Loading","fr":"Chargement","es":"Cargando","ar":"جاري التحميل"},
    'Loading...': {"en":"Loading...","fr":"Chargement...","es":"Cargando...","ar":"جاري التحميل..."},
    'PlayStation 5': {"en":"PlayStation 5","fr":"PlayStation 5","es":"PlayStation 5","ar":"بلاي ستيشن 5"},
    'PS5': {"en":"PS5","fr":"PS5","es":"PS5","ar":"بلايستيشن 5"},
    'PS5 Games': {"en":"PS5 Games","fr":"Jeux PS5","es":"Juegos PS5","ar":"ألعاب بلايستيشن 5"},
    'Explore verified PS5 games, packages, and direct download links.': {"en":"Explore verified PS5 games, packages, and direct download links.","fr":"Explorez les jeux PS5 vérifiés, paquets et liens directs.","es":"Explora juegos verificados de PS5, paquetes y enlaces de descarga directa.","ar":"استكشف ألعاب بلايستيشن 5 الموثوقة والحزم وروابط التحميل المباشرة."},
    'Xbox S/X': {"en":"Xbox S/X","fr":"Xbox S/X","es":"Xbox S/X","ar":"إكس بوكس S/X"},
    'Steam': {"en":"Steam","fr":"Steam","es":"Steam","ar":"ستيم"},

    'SteamTools': {"en":"SteamTools","fr":"Outils Steam","es":"Herramientas Steam","ar":"أدوات ستيم"},
    'TOOLS': {"en":"TOOLS","fr":"OUTILS","es":"HERRAMIENTAS","ar":"أدوات"},
    'SAVEGAME': { en: 'SAVEGAME', fr: 'SAUVEGARDE', es: 'PARTIDA GUARDADA', ar: 'ملفات الحفظ' },
    'Top Studios': {"en":"Top Studios","fr":"Meilleurs Studios","es":"Mejores Estudios","ar":"أفضل الاستوديوهات"},
    'Top Tech Companies': {"en":"Top Tech Companies","fr":"Meilleures Entreprises Tech","es":"Mejores Empresas Tech","ar":"أفضل شركات التقنية"},
    'Leading developers & creators shaping gaming worlds': {
        en: 'Leading developers & creators shaping gaming worlds',
        fr: 'Développeurs et créateurs majeurs façonnant les mondes du jeu vidéo',
        es: 'Desarrolladores líderes que crean mundos de videojuegos',
        ar: 'أبرز المطورين وصنّاع عوالم الألعاب حول العالم'
    },
    'Leading software developers & creative suites': {
        en: 'Leading software developers & creative suites',
        fr: 'Développeurs de logiciels majeurs et suites de création',
        es: 'Principales desarrolladores de software y suites creativas',
        ar: 'أبرز مطوري البرمجيات المتقدمة والحزم الإبداعية'
    },
    'View Full Directory': {
        en: 'View Full Directory',
        fr: 'Répertoire complet',
        es: 'Ver directorio completo',
        ar: 'دليل الاستوديوهات بالكامل'
    },
    'Studios in Vault': {
        en: 'Studios in Vault',
        fr: 'Studios en coffre',
        es: 'Estudios en bóveda',
        ar: 'استوديو بالخزينة'
    },
    'Flagship Ecosystem Showcase': {
        en: 'Flagship Ecosystem Showcase',
        fr: 'Vitrine des écosystèmes majeurs',
        es: 'Ecosistemas de estudios líderes',
        ar: 'منظومات الاستوديوهات الرائدة'
    },
    'Verified Games': {
        en: 'Verified Games',
        fr: 'Jeux vérifiés',
        es: 'Juegos verificados',
        ar: 'لعبة موثقة'
    },
    'Search studios or franchises...': {
        en: 'Search studios or franchises...',
        fr: 'Rechercher des studios ou franchises...',
        es: 'Buscar estudios o franquicias...',
        ar: 'ابحث عن استوديو أو عنوان لعبة...'
    },
    'Search software companies...': {
        en: 'Search software companies...',
        fr: 'Rechercher des entreprises...',
        es: 'Buscar empresas...',
        ar: 'ابحث عن شركات البرمجيات...'
    },
    'No studios found': {
        en: 'No studios found',
        fr: 'Aucun studio trouvé',
        es: 'No se encontraron estudios',
        ar: 'لم يتم العثور على استوديوهات'
    },
    'Try adjusting your search query or choosing another ecosystem.': {
        en: 'Try adjusting your search query or choosing another ecosystem.',
        fr: 'Essayez d\'ajuster votre recherche ou choisissez un autre écosystème.',
        es: 'Intenta ajustar tu búsqueda o elige otro ecosistema.',
        ar: 'جرّب تعديل كلمة البحث أو اختيار منظومة استوديوهات أخرى.'
    },
    'Explore Catalog': {
        en: 'Explore Catalog',
        fr: 'Explorer le catalogue',
        es: 'Explorar catálogo',
        ar: 'استكشف ألعاب الاستوديو'
    },
    'Show More Studios': {
        en: 'Show More Studios',
        fr: 'Afficher plus de studios',
        es: 'Mostrar más estudios',
        ar: 'عرض المزيد من الاستوديوهات'
    },
    'Remaining': {
        en: 'Remaining',
        fr: 'Restants',
        es: 'Restantes',
        ar: 'متبقية'
    },
    'Studio Ecosystem': {
        en: 'Studio Ecosystem',
        fr: 'Écosystème des studios',
        es: 'Ecosistema de estudios',
        ar: 'منظومة الاستوديوهات'
    },
    'Game Studios': {
        en: 'Game Studios',
        fr: 'Studios de Jeux',
        es: 'Estudios de Juegos',
        ar: 'استوديوهات الألعاب'
    },
    'Enterprise Software': {
        en: 'Enterprise Software',
        fr: 'Logiciels professionnels',
        es: 'Software profesional',
        ar: 'برمجيات احترافية'
    },
    'Game': { en: 'Game', fr: 'Jeu', es: 'Juego', ar: 'لعبة' },
    'Top Studios Directory': {
        en: 'Top Studios Directory',
        fr: 'Répertoire des Meilleurs Studios',
        es: 'Directorio de Mejores Estudios',
        ar: 'دليل أفضل الاستوديوهات'
    },
    'Explore All Studios': {
        en: 'Explore All Studios',
        fr: 'Explorer tous les studios',
        es: 'Explorar todos los estudios',
        ar: 'استكشف كافة الاستوديوهات'
    },
    'Most Games': {
        en: 'Most Games',
        fr: 'Plus de jeux',
        es: 'Más juegos',
        ar: 'الأكثر ألعاباً'
    },
    'Name (A-Z)': {
        en: 'Name (A-Z)',
        fr: 'Nom (A-Z)',
        es: 'Nombre (A-Z)',
        ar: 'الاسم (أ-ي)'
    },
    'Visitor Profile': { en: 'Visitor Profile', fr: 'Profil Visiteur', es: 'Perfil de Visitante', ar: 'الملف الشخصي للزائر' },
    'Liked': { en: 'Liked', fr: 'Aimés', es: 'Me gusta', ar: 'الإعجابات' },
    'Library': { en: 'Library', fr: 'Bibliothèque', es: 'Biblioteca', ar: 'المكتبة' },
    'Game Library': { en: 'Game Library', fr: 'Bibliothèque de jeux', es: 'Biblioteca de juegos', ar: 'مكتبة الألعاب' },
    'Library Status': { en: 'Library Status', fr: 'Statut dans la bibliothèque', es: 'Estado en biblioteca', ar: 'حالة المكتبة' },
    'Playing': { en: 'Playing', fr: 'En cours', es: 'Jugando', ar: 'قيد اللعب' },
    'Plan to Play': { en: 'Plan to Play', fr: 'Prévu', es: 'Planeo jugar', ar: 'مخطط للعب' },
    'Completed': { en: 'Completed', fr: 'Terminé', es: 'Completado', ar: 'مكتمل' },
    'On Hold': { en: 'On Hold', fr: 'En pause', es: 'En pausa', ar: 'معلق مؤقتاً' },
    'Dropped': { en: 'Dropped', fr: 'Abandonné', es: 'Abandonado', ar: 'متوقف' },
    'Remove from Library': { en: 'Remove from Library', fr: 'Retirer de la bibliothèque', es: 'Quitar de la biblioteca', ar: 'إزالة من المكتبة' },
    'Added to Library': { en: 'Added to Library', fr: 'Ajouté à la bibliothèque', es: 'Añadido a la biblioteca', ar: 'تمت الإضافة إلى المكتبة' },
    'Game history': { en: 'Game history', fr: 'Historique des jeux', es: 'Historial de juegos', ar: 'سجل الألعاب' },
    'Favorites': { en: 'Favorites', fr: 'Favoris', es: 'Favoritos', ar: 'المفضلة' },
    'SecretArea Statistics': { en: 'SecretArea Statistics', fr: 'Statistiques SecretArea', es: 'Estadísticas de SecretArea', ar: 'إحصائيات المنطقة السرية' },
    'Total Points Earned': { en: 'Total Points Earned', fr: 'Total des points gagnés', es: 'Puntos totales ganados', ar: 'إجمالي النقاط المكتسبة' },
    'Total Points': { en: 'Total Points', fr: 'Points Totaux', es: 'Puntos Totales', ar: 'مجموع النقاط' },
    'Games Viewed': { en: 'Games Viewed', fr: 'Jeux Vus', es: 'Juegos Vistos', ar: 'الألعاب التي تمت مشاهدتها' },
    'Games Liked': { en: 'Games Liked', fr: 'Jeux Aimés', es: 'Juegos que me Gustan', ar: 'ألعاب أعجبتني' },
    'Badges Earned': { en: 'Badges Earned', fr: 'Badges Obtenus', es: 'Insignias Ganadas', ar: 'الشارات المكتسبة' },
    'Configured PC Hardware': { en: 'Configured PC Hardware', fr: 'Matériel PC Configuré', es: 'Hardware de PC Configurado', ar: 'مكونات جهاز الكمبيوتر' },
    'Total Games Viewed': { en: 'Total Games Viewed', fr: 'Total des jeux vus', es: 'Total de juegos vistos', ar: 'إجمالي الألعاب المعروضة' },
    'Content Liked': { en: 'Content Liked', fr: 'Contenu aimé', es: 'Contenido gustado', ar: 'المحتوى المفضل' },
    'Member Since': { en: 'Member Since', fr: 'Membre depuis', es: 'Miembro desde', ar: 'عضو منذ' },
    'Live': { en: 'Live', fr: 'En direct', es: 'En vivo', ar: 'مباشر' },
    'Points': { en: 'Points', fr: 'Points', es: 'Puntos', ar: 'نقاط' },
    'pts': { en: 'pts', fr: 'pts', es: 'pts', ar: 'نقطة' },
    'games': { en: 'games', fr: 'jeux', es: 'juegos', ar: 'ألعاب' },
    'likes': { en: 'likes', fr: 'j\'aimes', es: 'me gusta', ar: 'إعجابات' },
    'Next Rank': { en: 'Next Rank', fr: 'Prochain rang', es: 'Siguiente rango', ar: 'الرتبة التالية' },
    'Progress to Next Rank': { en: 'Progress to Next Rank', fr: 'Progression vers le prochain rang', es: 'Progreso al siguiente rango', ar: 'التقدم للرتبة التالية' },
    'points needed': { en: 'points needed', fr: 'points nécessaires', es: 'puntos necesarios', ar: 'النقاط المطلوبة' },
    'Achievements & Badges': { en: 'Achievements & Badges', fr: 'Réalisations et badges', es: 'Logros y medallas', ar: 'الإنجازات والشارات' },
    'Earned': { en: 'Earned', fr: 'Gagné', es: 'Ganado', ar: 'مكتسب' },
    'Locked': { en: 'Locked', fr: 'Verrouillé', es: 'Bloqueado', ar: 'مقفلة' },
    'Keep exploring to unlock more Badges!': { en: 'Keep exploring to unlock more Badges!', fr: 'Continuez à explorer pour débloquer plus de badges !', es: '¡Sigue explorando para desbloquear más insignias!', ar: 'استمر في الاستكشاف لفتح المزيد من الشارات!' },
    'Recent Activity': { en: 'Recent Activity', fr: 'Activité récente', es: 'Actividad reciente', ar: 'النشاط الأخير' },
    'Viewed': { en: 'Viewed', fr: 'Vu', es: 'Visto', ar: 'شوهد' },
    'How to level up?': { en: 'How to level up?', fr: 'Comment monter en niveau ?', es: '¿Cómo subir de nivel?', ar: 'كيف ترفع مستواك؟' },
    'Earn points by interacting with games: View (+1), Like (+2), Favorite (+2), and Download (+5). Unlocking ranks gives you special status in the community!': { en: 'Earn points by interacting with games: View (+1), Like (+2), Favorite (+2), and Download (+5). Unlocking ranks gives you special status in the community!', fr: 'Gagnez des points en interagissant avec les jeux : Vue (+1), J\'aime (+2), Favoris (+2) et Téléchargement (+5). Débloquer des rangs vous donne un statut spécial !', es: 'Gana puntos interactuando con juegos: Ver (+1), Me gusta (+2), Favorito (+2) y Descargar (+5). ¡Desbloquear rangos te da un estado especial!', ar: 'اربح النقاط من خلال التفاعل مع الألعاب: مشاهدة (+1)، إعجاب (+2)، مفضلة (+2)، وتنزيل (+5). فتح الرتب يمنحك مكانة خاصة في المجتمع!' },
    'Cub Wolf': { en: 'Cub Wolf', fr: 'Loupceau', es: 'Lobo Cachorro', ar: 'شبل الذئب' },
    'Pup Wolf': { en: 'Pup Wolf', fr: 'Jeune Loup', es: 'Lobo Joven', ar: 'جرو الذئب' },
    'Juvenile Wolf': { en: 'Juvenile Wolf', fr: 'Loup Juvénile', es: 'Lobo Juvenil', ar: 'ذئب يافع' },
    'Subordinate Wolf': { en: 'Subordinate Wolf', fr: 'Loup Subalterne', es: 'Lobo Subordinado', ar: 'ذئب تابع' },
    'Beta Wolf': { en: 'Beta Wolf', fr: 'Loup Bêta', es: 'Lobo Beta', ar: 'ذئب بيتا' },
    'Alpha Wolf': { en: 'Alpha Wolf', fr: 'Loup Alpha', es: 'Lobo Alfa', ar: 'ذئب ألفا' },
    'First Blood': { en: 'First Blood', fr: 'Premier Sang', es: 'Primera Sangre', ar: 'أول قطرة دم' },
    'Explorer': { en: 'Explorer', fr: 'Explorateur', es: 'Explorador', ar: 'مستكشف' },
    'Enthusiast': { en: 'Enthusiast', fr: 'Enthousiaste', es: 'Entusiasta', ar: 'متحمس' },
    'Critic': { en: 'Critic', fr: 'Critique', es: 'Crítico', ar: 'ناقد' },
    'Fanboy': { en: 'Fanboy', fr: 'Fanboy', es: 'Fanático', ar: 'معجب' },
    'Rising Pup': { en: 'Rising Pup', fr: 'Chiot Montant', es: 'Cachorro en Ascenso', ar: 'جرو صاعد' },
    'Loyal Member': { en: 'Loyal Member', fr: 'Membre Fidèle', es: 'Miembro Leal', ar: 'عضو مخلص' },
    'The Alpha': { en: 'The Alpha', fr: 'L\'Alpha', es: 'El Alfa', ar: 'الألفا' },
    'Novice Scout': { en: 'Novice Scout', fr: 'Éclaireur Novice', es: 'Explorador Novato', ar: 'كشاف مبتدئ' },
    'Hunter Wolf': { en: 'Hunter Wolf', fr: 'Loup Chasseur', es: 'Lobo Cazador', ar: 'ذئب صياد' },
    'Lone Wolf': { en: 'Lone Wolf', fr: 'Loup Solitaire', es: 'Lobo Solitario', ar: 'ذئب وحيد' },
    'Fenrir': { en: 'Fenrir', fr: 'Fenrir', es: 'Fenrir', ar: 'فنرير' },
    'Wolf Rank Progression': { en: 'Wolf Rank Progression', fr: 'Progression du Rang Loup', es: 'Progresión de Rango Lobo', ar: 'تقدم رتبة الذئب' },
    'Very Hard to Earn (+1/view)': { en: 'Very Hard to Earn (+1/view)', fr: 'Très difficile à obtenir (+1/vue)', es: 'Muy difícil de ganar (+1/vista)', ar: 'صعب جداً الحصول عليها (+1/مشاهدة)' },
    'games logged': { en: 'games logged', fr: 'jeux enregistrés', es: 'juegos registrados', ar: 'ألعاب مسجلة' },
    'in liked list': { en: 'in liked list', fr: 'dans la liste des j\'aime', es: 'en la lista de me gusta', ar: 'في قائمة الإعجابات' },
    'Unlocked achievements': { en: 'Unlocked achievements', fr: 'Succès débloqués', es: 'Logros desbloqueados', ar: 'الإنجازات المفتوحة' },
    'View your first 100 games': { en: 'View your first 100 games', fr: 'Voir vos 100 premiers jeux', es: 'Ver tus primeros 100 juegos', ar: 'شاهد أول 100 لعبة لك' },
    'View 500 different games': { en: 'View 500 different games', fr: 'Voir 500 jeux différents', es: 'Ver 500 juegos diferentes', ar: 'شاهد 500 لعبة مختلفة' },
    'View 2,000 different games': { en: 'View 2,000 different games', fr: 'Voir 2 000 jeux différents', es: 'Ver 2.000 juegos diferentes', ar: 'شاهد 2000 لعبة مختلفة' },
    'Like 50 games': { en: 'Like 50 games', fr: 'Aimer 50 jeux', es: 'Me gusta 50 juegos', ar: 'الإعجاب بـ 50 لعبة' },
    'Like 250 games': { en: 'Like 250 games', fr: 'Aimer 250 jeux', es: 'Me gusta 250 juegos', ar: 'الإعجاب بـ 250 لعبة' },
    'Reach Pup Wolf rank (250 XP)': { en: 'Reach Pup Wolf rank (250 XP)', fr: 'Atteindre le rang Jeune Loup (250 XP)', es: 'Alcanzar el rango Lobo Joven (250 XP)', ar: 'الوصول إلى رتبة جرو الذئب (250 خبرة)' },
    'Reach Hunter Wolf rank (1,000 XP)': { en: 'Reach Hunter Wolf rank (1,000 XP)', fr: 'Atteindre le rang Loup Chasseur (1 000 XP)', es: 'Alcanzar el rango Lobo Cazador (1,000 XP)', ar: 'الوصول إلى رتبة ذئب صياد (1000 خبرة)' },
    'Reach Lone Wolf rank (5,000 XP)': { en: 'Reach Lone Wolf rank (5,000 XP)', fr: 'Atteindre le rang Loup Solitaire (5 000 XP)', es: 'Alcanzar el rango Lobo Solitario (5,000 XP)', ar: 'الوصول إلى رتبة ذئب وحيد (5000 خبرة)' },
    'Reach Alpha Wolf rank (20,000 XP)': { en: 'Reach Alpha Wolf rank (20,000 XP)', fr: 'Atteindre le rang Loup Alpha (20 000 XP)', es: 'Alcanzar el rango Lobo Alfa (20,000 XP)', ar: 'الوصول إلى رتبة ذئب ألفا (20000 خبرة)' },
    'Unlock the ultimate Fenrir rank (50,000 XP)': { en: 'Unlock the ultimate Fenrir rank (50,000 XP)', fr: 'Débloquer le rang ultime Fenrir (50 000 XP)', es: 'Desbloquear el rango definitivo Fenrir (50,000 XP)', ar: 'افتح رتبة فنرير النهائية (50000 خبرة)' },
    'View your first game': { en: 'View your first game', fr: 'Voir votre premier jeu', es: 'Ver tu primer juego', ar: 'شاهد لعبتك الأولى' },
    'View 10 different games': { en: 'View 10 different games', fr: 'Voir 10 jeux différents', es: 'Ver 10 juegos diferentes', ar: 'شاهد 10 ألعاب مختلفة' },
    'View 50 different games': { en: 'View 50 different games', fr: 'Voir 50 jeux différents', es: 'Ver 50 juegos diferentes', ar: 'شاهد 50 لعبة مختلفة' },
    'Like your first game': { en: 'Like your first game', fr: 'Aimer votre premier jeu', es: 'Dar me gusta a tu primer juego', ar: 'أعجب بلعبتك الأولى' },
    'Like 10 games': { en: 'Like 10 games', fr: 'Aimer 10 jeux', es: 'Dar me gusta a 10 juegos', ar: 'أعجب بـ 10 ألعاب' },
    'Reach Pup Wolf rank': { en: 'Reach Pup Wolf rank', fr: 'Atteindre le rang Jeune Loup', es: 'Alcanzar el rango Lobo Joven', ar: 'الوصول إلى رتبة جرو الذئب' },
    'Earn 100,000 points': { en: 'Earn 100,000 points', fr: 'Gagner 100 000 points', es: 'Ganar 100.000 puntos', ar: 'اربح 100,000 نقطة' },
    'Reach Alpha Wolf rank': { en: 'Reach Alpha Wolf rank', fr: 'Atteindre le rang Loup Alpha', es: 'Alcanzar el rango Lobo Alfa', ar: 'الوصول إلى رتبة ذئب ألفا' },
    'No recent activity yet. Go explore some games!': { en: 'No recent activity yet. Go explore some games!', fr: 'Aucune activité récente. Allez explorer des jeux !', es: 'Aún no hay actividad reciente. ¡Ve a explorar algunos juegos!', ar: 'لا يوجد نشاط أخير بعد. اذهب لاستكشاف بعض الألعاب!' },
    'Login': { en: 'Login', fr: 'Connexion', es: 'Iniciar sesión', ar: 'تسجيل الدخول' },
    'Guest mode': { en: 'Guest mode', fr: 'Mode Invité', es: 'Modo Invitado', ar: 'وضع الزائر' },
    'Terminal': { en: 'Terminal', fr: 'Terminal', es: 'Terminal', ar: 'الطرفية' },
    'Come back to terminal page': { en: 'Come back to terminal page', fr: 'Retourner à la page du terminal', es: 'Volver a la página de la terminal', ar: 'العودة إلى صفحة الطرفية' },
    'You are in Guest Mode. Login to save your profile.': { en: 'You are in Guest Mode. Login to save your profile.', fr: 'Vous êtes en mode invité. Connectez-vous pour enregistrer votre profil.', es: 'Estás en modo invitado. Inicia sesión para guardar tu perfil.', ar: 'أنت في وضع الزائر. سجل الدخول لحفظ ملفك الشخصي.' },
    'Settings': { en: 'Settings', fr: 'Paramètres', es: 'Ajustes', ar: 'الإعدادات' },
    'Notifications': { en: 'Notifications', fr: 'Notifications', es: 'Notificaciones', ar: 'الإشعارات' },
    'Toggle theme': { en: 'Toggle theme', fr: 'Changer de thème', es: 'Cambiar tema', ar: 'تبديل المظهر' },
    'Sign in to SecretArea': { en: 'Sign in to SecretArea', fr: 'Se connecter à SecretArea', es: 'Iniciar sesión en SecretArea', ar: 'تسجيل الدخول إلى المنطقة السرية' },
    'Login with Google or Discord to sync your favorites and profile.': { en: 'Login with Google or Discord to sync your favorites and profile.', fr: 'Connectez-vous avec Google ou Discord pour synchroniser vos favoris et votre profil.', es: 'Inicia sesión con Google o Discord para sincronizar tus favoritos y perfil.', ar: 'سجل الدخول باستخدام Google أو Discord لمزامنة مفضلاتك وملفك الشخصي.' },
    'Continue as Guest': { en: 'Continue as Guest', fr: 'Continuer en tant qu\'invité', es: 'Continuar como invitado', ar: 'المتابعة كزائر' },
    'Personal': { en: 'Personal', fr: 'Personnel', es: 'Personal', ar: 'شخصي' },
    'Join the Pack': { en: 'Join the Pack', fr: 'Rejoignez la meute', es: 'Únete a la manada', ar: 'انضم إلى القطيع' },
    'Login with Google': { en: 'Login with Google', fr: 'Connexion avec Google', es: 'Iniciar sesión con Google', ar: 'تسجيل الدخول باستخدام Google' },
    'Login with Discord': { en: 'Login with Discord', fr: 'Connexion avec Discord', es: 'Iniciar sesión con Discord', ar: 'تسجيل الدخول باستخدام Discord' },
    'Login with GitHub': { en: 'Login with GitHub', fr: 'Connexion avec GitHub', es: 'Iniciar sesión con GitHub', ar: 'تسجيل الدخول باستخدام GitHub' },
    'Cancel': { en: 'Cancel', fr: 'Annuler', es: 'Cancelar', ar: 'إلغاء' },
    'Gmail Login Required': { en: 'Gmail Login Required', fr: 'Connexion Gmail requise', es: 'Inicio de sesión con Gmail requerido', ar: 'تسجيل الدخول عبر Gmail مطلوب' },
    'Gmail Required': { en: 'Gmail Required', fr: 'Gmail requis', es: 'Gmail requerido', ar: 'مطلوب حساب Gmail' },
    'Unlock Free Accounts': { en: 'Unlock Free Accounts', fr: 'Débloquer les comptes gratuits', es: 'Desbloquear cuentas gratuitas', ar: 'فتح الحسابات المجانية' },
    'Unlock Mastergift': { en: 'Unlock Mastergift', fr: 'Débloquer Mastergift', es: 'Desbloquear Mastergift', ar: 'فتح هدية الماستر' },
    'Sign in with Google / Gmail to access Free Accounts and Master Gift rewards. Guest accounts cannot view these credentials.': {
      en: 'Sign in with Google / Gmail to access Free Accounts and Master Gift rewards. Guest accounts cannot view these credentials.',
      fr: 'Connectez-vous avec Google / Gmail pour accéder aux comptes gratuits et aux Mastergifts. Les invités ne peuvent pas voir ces identifiants.',
      es: 'Inicia sesión con Google / Gmail para acceder a cuentas gratuitas y recompensas Master Gift. Las cuentas de invitado no pueden ver estas credenciales.',
      ar: 'سجل الدخول باستخدام Google / Gmail للوصول إلى الحسابات المجانية وهدايا الماستر. لا يمكن لحسابات الزوار رؤية هذه البيانات.'
    },
    'Continue Browsing as Guest': { en: 'Continue Browsing as Guest', fr: 'Continuer en tant qu\'invité', es: 'Continuar navegando como invitado', ar: 'متابعة التصفح كزائر' },
    'Exclusive for Registered Members': { en: 'Exclusive for Registered Members', fr: 'Exclusif aux membres enregistrés', es: 'Exclusivo para miembros registrados', ar: 'حصري للأعضاء المسجلين' },
    'Sign in with Google to view accounts': { en: 'Sign in with Google to view accounts', fr: 'Connectez-vous avec Google pour voir les comptes', es: 'Inicia sesión con Google para ver las cuentas', ar: 'سجل الدخول باستخدام Google لرؤية الحسابات' },
    'Sign in with Google to view master gifts': { en: 'Sign in with Google to view master gifts', fr: 'Connectez-vous avec Google pour voir les mastergifts', es: 'Inicia sesión con Google para ver los master gifts', ar: 'سجل الدخول باستخدام Google لرؤية هدايا الماستر' },
    'Instant access to daily verified Steam & Master Gift accounts': { en: 'Instant access to daily verified Steam & Master Gift accounts', fr: 'Accès instantané aux comptes Steam et Master Gift vérifiés quotidiennement', es: 'Acceso instantáneo a cuentas verificadas de Steam y Master Gift diariamente', ar: 'وصول فوري إلى حسابات Steam وهدايا الماستر المؤكدة يوميًا' },
    'Official Socials': { en: 'Official Socials', fr: 'Réseaux officiels', es: 'Redes oficiales', ar: 'الحسابات الرسمية' },
    'Real Links': { en: 'Real Links', fr: 'Liens réels', es: 'Enlaces reales', ar: 'روابط حقيقية' },
    'Menu': { en: 'Menu', fr: 'Menu', es: 'Menú', ar: 'القائمة' },
    'Account & Terminal': { en: 'Account & Terminal', fr: 'Compte & Terminal', es: 'Cuenta y Terminal', ar: 'الحساب والطرفية' },
    'SecretArea Library': { en: 'SecretArea Library', fr: 'Bibliothèque SecretArea', es: 'Biblioteca SecretArea', ar: 'مكتبة سيكريت اريا' },
    'Vault Library': { en: 'SecretArea Library', fr: 'Bibliothèque SecretArea', es: 'Biblioteca SecretArea', ar: 'مكتبة سيكريت اريا' },
    'PC Games': { en: 'PC Games', fr: 'Jeux PC', es: 'Juegos de PC', ar: 'ألعاب الكمبيوتر' },
    'Game Hypervisor': { en: 'Game Hypervisor', fr: 'Hyperviseur de Jeux', es: 'Hipervisor de Juegos', ar: 'مشغلات ومحاكيات الألعاب' },
    'Tools & Software': { en: 'Tools & Software', fr: 'Outils & Logiciels', es: 'Herramientas y Software', ar: 'الأدوات والبرامج' },
    'SaveGame Archives': { en: 'SaveGame Archives', fr: 'Archives de Sauvegardes', es: 'Archivos de Partidas Guardadas', ar: 'أرشيف ملفات الحفظ' },
    'Explore verified PC games, repacks, and direct download channels.': {
      en: 'Explore verified PC games, repacks, and direct download channels.',
      fr: 'Explorez des jeux PC vérifiés, des repacks et des liens de téléchargement direct.',
      es: 'Explora juegos de PC verificados, repacks y canales de descarga directa.',
      ar: 'استكشف ألعاب الكمبيوتر الموثوقة والريباك وروابط التحميل المباشرة.'
    },
    'Virtualization platforms, emulators, and system runtimes.': {
      en: 'Virtualization platforms, emulators, and system runtimes.',
      fr: 'Plateformes de virtualisation, émulateurs et bibliothèques système.',
      es: 'Plataformas de virtualización, emuladores y tiempos de ejecución del sistema.',
      ar: 'منصات المحاكاة الافتراضية والمحاكيات ومكتبات تشغيل النظام.'
    },
    'Steam utility items, manifests, and library management tools.': {
      en: 'Steam utility items, manifests, and library management tools.',
      fr: 'Utilitaires Steam, manifestes et outils de gestion de bibliothèque.',
      es: 'Utilidades de Steam, manifiestos y herramientas de gestión de bibliotecas.',
      ar: 'أدوات وملفات مانيفست ستيم وبرامج إدارة المكتبة.'
    },
    'Architecture, graphic design, and productivity software tools.': {
      en: 'Architecture, graphic design, and productivity software tools.',
      fr: 'Logiciels d\'architecture, de conception graphique et de productivité.',
      es: 'Herramientas de software de arquitectura, diseño gráfico y productividad.',
      ar: 'برامج وأدوات الهندسة المعمارية والتصميم الجرافيكي والإنتاجية.'
    },
    'Completed game saves, progression unlocks, and backup archives.': {
      en: 'Completed game saves, progression unlocks, and backup archives.',
      fr: 'Sauvegardes de jeux complètes, déblocages de progression et archives.',
      es: 'Partidas guardadas completas, desbloqueos de progresión y archivos de respaldo.',
      ar: 'ملفات حفظ ألعاب مكتملة وفتح مراحل وتخزينات احتياطية.'
    },
    'Reload Data': { en: 'Reload Data', fr: 'Recharger les données', es: 'Recargar datos', ar: 'إعادة تحميل البيانات' },
    'Runs Great': { en: 'Runs Great', fr: 'Fonctionne parfaitement', es: 'Funciona excelente', ar: 'يعمل بكفاءة عالية' },
    'Might Struggle': { en: 'Might Struggle', fr: 'Peut saccader', es: 'Podría tener difficulties', ar: 'قد يواجه بطئاً' },
    'Won\'t Run': { en: 'Won\'t Run', fr: 'Ne fonctionnera pas', es: 'No funcionará', ar: 'لن يعمل' },
    'Add to Favorites': { en: 'Add to Favorites', fr: 'Ajouter aux favoris', es: 'Añadir a favoritos', ar: 'إضافة إلى المفضلة' },
    'Remove from Favorites': { en: 'Remove from Favorites', fr: 'Retirer des favoris', es: 'Eliminar de favoritos', ar: 'إزالة من المفضلة' },
    'Scroll to Library': { en: 'Scroll to Library', fr: 'Aller à la bibliothèque', es: 'Ir a la biblioteca', ar: 'الانتقال إلى المكتبة' },
    'Explore Library': { en: 'Explore Library', fr: 'Explorer la bibliothèque', es: 'Explorar la biblioteca', ar: 'استكشف المكتبة' },
    'PC Games, Tools & Saves': { en: 'PC Games, Tools & Saves', fr: 'Jeux PC, Outils & Sauvegardes', es: 'Juegos de PC, Herramientas y Partidas', ar: 'ألعاب الكمبيوتر والأدوات وملفات الحفظ' },
    'Copy All': { en: 'Copy All', fr: 'Tout Copier', es: 'Copiar Todo', ar: 'نسخ الكل' },
    'Copied!': { en: 'Copied!', fr: 'Copié !', es: '¡Copiado!', ar: 'تم النسخ!' },
    'Show Password': { en: 'Show Password', fr: 'Afficher le mot de passe', es: 'Mostrar contraseña', ar: 'إظهار كلمة المرور' },
    'Hide Password': { en: 'Hide Password', fr: 'Masquer le mot de passe', es: 'Ocultar contraseña', ar: 'إخفاء كلمة المرور' },
    'Search accounts or games...': { en: 'Search accounts or games...', fr: 'Rechercher des comptes ou jeux...', es: 'Buscar cuentas o juegos...', ar: 'البحث عن حسابات أو ألعاب...' },
    'Search gifts or services...': { en: 'Search gifts or services...', fr: 'Rechercher des cadeaux ou services...', es: 'Buscar regalos o servicios...', ar: 'البحث عن هدايا أو خدمات...' },
    'All Status': { en: 'All Status', fr: 'Tous les statuts', es: 'Todos los estados', ar: 'كل الحالات' },
    'Online': { en: 'Online', fr: 'En ligne', es: 'En línea', ar: 'متصل' },
    'Offline': { en: 'Offline', fr: 'Hors ligne', es: 'Desconectado', ar: 'غير متصل' },
    'Verified': { en: 'Verified', fr: 'Vérifié', es: 'Verificado', ar: 'مؤكد' },
    'Community Vault': { en: 'Community Vault', fr: 'Coffre Communautaire', es: 'Bóveda Comunitaria', ar: 'خزنة المجتمع' },
    'Master Vault': { en: 'Master Vault', fr: 'Coffre Master', es: 'Bóveda Master', ar: 'خزنة الماستر' },
    'Total Accounts': { en: 'Total Accounts', fr: 'Total des comptes', es: 'Total de cuentas', ar: 'إجمالي الحسابات' },
    'Total Gifts': { en: 'Total Gifts', fr: 'Total des cadeaux', es: 'Total de regalos', ar: 'إجمالي الهدايا' },
    'Active Now': { en: 'Active Now', fr: 'Actif maintenant', es: 'Activo ahora', ar: 'نشط الآن' },
    'Prev': { en: 'Prev', fr: 'Préc', es: 'Ant', ar: 'السابق' },
    'Next': { en: 'Next', fr: 'Suiv', es: 'Sig', ar: 'التالي' },
    'Page': { en: 'Page', fr: 'Page', es: 'Página', ar: 'صفحة' },
    'No matching accounts found': { en: 'No matching accounts found', fr: 'Aucun compte correspondant trouvé', es: 'No se encontraron cuentas coincidentes', ar: 'لم يتم العثور على حسابات مطابقة' },
    'No matching gifts found': { en: 'No matching gifts found', fr: 'Aucun cadeau correspondant trouvé', es: 'No se encontraron regalos coincidentes', ar: 'لم يتم العثور على هدايا مطابقة' },
    'Try resetting your search query or filters.': { en: 'Try resetting your search query or filters.', fr: 'Essayez de réinitialiser votre recherche ou vos filtres.', es: 'Intente restablecer su búsqueda o filtros.', ar: 'حاول إعادة تعيين البحث أو التصفية.' },
    'These accounts belong to the community. Please don\'t change the passwords!': {
      en: 'These accounts belong to the community. Please don\'t change the passwords!',
      fr: 'Ces comptes appartiennent à la communauté. Veuillez ne pas changer les mots de passe !',
      es: 'Estas cuentas pertenecen a la comunidad. ¡Por favor no cambies las contraseñas!',
      ar: 'هذه الحسابات ملك للمجتمع، يرجى عدم تغيير كلمات المرور!'
    },

    // Report & Links Status Notification Banners (Multi-language EN, FR, ESP, AR)
    'Download Links Updated & Verified': {
        en: 'Download Links Updated & Verified',
        fr: 'Liens de téléchargement mis à jour & vérifiés',
        es: 'Enlaces de descarga actualizados y verificados',
        ar: 'تم تحديث روابط التحميل والتحقق منها'
    },
    'Report Status: In Progress': {
        en: 'Report Status: In Progress',
        fr: 'Statut du signalement : En cours',
        es: 'Estado del reporte: En progreso',
        ar: 'حالة البلاغ: قيد المتابعة والإصلاح'
    },
    'Report Status: Issue Under Review': {
        en: 'Report Status: Issue Under Review',
        fr: "Statut du signalement : En attente d'examen",
        es: 'Estado del reporte: En revisión',
        ar: 'حالة البلاغ: قيد مراجعة الإدارة'
    },
    'Download Links Have Been Repaired & Updated!': {
        en: 'Download Links Have Been Repaired & Updated!',
        fr: 'Les liens de téléchargement ont été réparés et mis à jour !',
        es: '¡Los enlaces de descarga han sido reparados y actualizados!',
        ar: 'تم إصلاح وتحديث روابط التحميل بنجاح!'
    },
    'Admin Team Is Actively Working On Links': {
        en: 'Admin Team Is Actively Working On Links',
        fr: "L'équipe d'administration répare actuellement les liens",
        es: 'El equipo de administración está trabajando en los enlaces',
        ar: 'فريق الإدارة يعمل حالياً على فحص واستبدال الروابط'
    },
    'Broken Link Report Received': {
        en: 'Broken Link Report Received',
        fr: 'Signalement de lien brisé reçu',
        es: 'Reporte de enlace caído recibido',
        ar: 'تم استلام بلاغ بوجود خلل في روابط التحميل'
    },
    'Live Sync: Guest & User Notification': {
        en: 'Live Sync: Guest & User Notification',
        fr: 'Synchronisation en direct : Invités & Membres',
        es: 'Sincronización en vivo: Invitados y Miembros',
        ar: 'تحديث فوري مباشر: للزوار والأعضاء'
    },
    'The reported issues for this item have been reviewed and repaired by the admin team. All download mirrors below are updated and verified for safe download.': {
        en: 'The reported issues for this item have been reviewed and repaired by the admin team. All download mirrors below are updated and verified for safe download.',
        fr: "Les problèmes signalés pour cet élément ont été examinés et corrigés par l'équipe d'administration. Tous les miroirs de téléchargement ci-dessous sont à jour et vérifiés.",
        es: 'Los problemas reportados para este elemento han sido revisados y reparados por el equipo de administración. Todos los servidores de descarga a continuación están actualizados y verificados.',
        ar: 'تمت مراجعة الخلل المبلغ عنه وإصلاحه بالكامل من قبل فريق الإدارة. جميع سيرفرات التحميل بالأسفل محدثة ومفحوصة بالكامل وجاهزة للتحميل الآمن السريع.'
    },
    'Repaired on': {
        en: 'Repaired on',
        fr: 'Réparé le',
        es: 'Reparado el',
        ar: 'تاريخ الإصلاح'
    },
    'Verified by': {
        en: 'Verified by',
        fr: 'Vérifié par',
        es: 'Verificado por',
        ar: 'تم الفحص بواسطة'
    },
    'Admin': {
        en: 'Admin',
        fr: 'Administrateur',
        es: 'Administrador',
        ar: 'المشرف'
    },
    'Go to Download Mirrors ↓': {
        en: 'Go to Download Mirrors ↓',
        fr: 'Aller aux miroirs de téléchargement ↓',
        es: 'Ir a los enlaces de descarga ↓',
        ar: 'الانتقال لروابط وسيرفرات التحميل ↓'
    },
    'Dismiss notice': {
        en: 'Dismiss notice',
        fr: 'Masquer la notification',
        es: 'Descartar aviso',
        ar: 'إغلاق التنبيه'
    },
    'Live Link Status Update': {
        en: 'Live Link Status Update',
        fr: 'Mise à jour du statut en direct',
        es: 'Actualización de enlace en vivo',
        ar: 'تنبيه فوري: تحديث حالة الروابط'
    },
    'Realtime': {
        en: 'Realtime',
        fr: 'Temps réel',
        es: 'Tiempo real',
        ar: 'مباشر'
    },
    'Status updated to': {
        en: 'Status updated to',
        fr: 'Statut mis à jour à',
        es: 'Estado actualizado a',
        ar: 'تم تحديث الحالة إلى'
    },
    'Download links have been repaired and updated by admin!': {
        en: 'Download links have been repaired and updated by admin!',
        fr: "Les liens de téléchargement ont été réparés et mis à jour par l'admin !",
        es: '¡Los enlaces de descarga han sido reparados y actualizados por el admin!',
        ar: 'تم إصلاح وتحديث روابط التحميل بنجاح من قبل المشرف!'
    },
    'All Mirrors Live & Verified by Admin': {
        en: 'All Mirrors Live & Verified by Admin',
        fr: "Tous les miroirs sont actifs & vérifiés par l'admin",
        es: 'Todos los servidores activos y verificados por el admin',
        ar: 'جميع السيرفرات تعمل وتم فحصها وتحديثها'
    },
    'Links Under Maintenance': {
        en: 'Links Under Maintenance',
        fr: 'Liens en cours de maintenance',
        es: 'Enlaces en mantenimiento',
        ar: 'الروابط قيد الصيانة والتحديث'
    },
    'Link Reported - Use Backup Mirrors': {
        en: 'Link Reported - Use Backup Mirrors',
        fr: 'Lien signalé - Utilisez les miroirs de secours',
        es: 'Enlace reportado - Usa los servidores de respaldo',
        ar: 'تم الإبلاغ عن خلل - استخدم السيرفرات البديلة'
    },
    'Updated Link': {
        en: 'Updated Link',
        fr: 'Lien mis à jour',
        es: 'Enlace actualizado',
        ar: 'رابط محدث'
    },
    'Updated Mirror': {
        en: 'Updated Mirror',
        fr: 'Miroir mis à jour',
        es: 'Servidor actualizado',
        ar: 'سيرفر محدث'
    },
    'Notification Banners': {
        en: 'Notification Banners',
        fr: 'Bannières de notification',
        es: 'Banners de notificación',
        ar: 'لافتات الإشعارات والتنبيهات'
    },
    'Verified by : Admin': {
        en: 'Verified by : Admin',
        fr: 'Vérifié par : Administrateur',
        es: 'Verificado por : Administrador',
        ar: 'تم التحقق بواسطة : المشرف'
    },
    'Access Denied - Guest Mode': {
        en: 'Access Denied - Guest Mode',
        fr: 'Accès Refusé - Mode Invité',
        es: 'Acceso Denegado - Modo Invitado',
        ar: 'تم رفض الوصول - وضع الزائر'
    },
    'Data Reloaded Successfully': {
        en: 'Data Reloaded Successfully',
        fr: 'Données rechargées avec succès',
        es: 'Datos recargados con éxito',
        ar: 'تم تحديث البيانات بنجاح'
    },
    'Catalog updated with the latest live data.': {
        en: 'Catalog updated with the latest live data.',
        fr: 'Catalogue mis à jour avec les dernières données en direct.',
        es: 'Catálogo actualizado con los datos en vivo más recientes.',
        ar: 'تم تحديث الدليل بأحدث البيانات المباشرة.'
    },
    'Offline Mode Active': {
        en: 'Offline Mode Active',
        fr: 'Mode hors ligne actif',
        es: 'Modo sin conexión activo',
        ar: 'وضع عدم الاتصال نشط'
    },
    'Serving offline catalog resources.': {
        en: 'Serving offline catalog resources.',
        fr: 'Affichage des ressources du catalogue hors ligne.',
        es: 'Mostrando recursos del catálogo sin conexión.',
        ar: 'يتم عرض موارد الدليل المحفوظة بلا اتصال.'
    },
    'Delete Report': {
        en: 'Delete Report',
        fr: 'Supprimer le signalement',
        es: 'Eliminar reporte',
        ar: 'حذف البلاغ'
    },
    'Delete All Reports': {
        en: 'Delete All Reports',
        fr: 'Supprimer tous les signalements',
        es: 'Eliminar todos los reportes',
        ar: 'حذف جميع البلاغات'
    },
    'Delete Selected Reports': {
        en: 'Delete Selected Reports',
        fr: 'Supprimer les signalements sélectionnés',
        es: 'Eliminar reportes seleccionados',
        ar: 'حذف البلاغات المحددة'
    },
    'Clear Dismissed Reports': {
        en: 'Clear Dismissed Reports',
        fr: 'Effacer les signalements ignorés',
        es: 'Limpiar reportes descartados',
        ar: 'مسح البلاغات المستبعدة'
    },
    'Clear Fixed Reports': {
        en: 'Clear Fixed Reports',
        fr: 'Effacer les signalements corrigés',
        es: 'Limpiar reportes corregidos',
        ar: 'مسح البلاغات التي تم إصلاحها'
    },
    'This report will be permanently removed.': {
        en: 'This report will be permanently removed.',
        fr: 'Ce signalement sera supprimé définitivement.',
        es: 'Este reporte será eliminado permanentemente.',
        ar: 'سيتم حذف هذا البلاغ بشكل نهائي.'
    },
    'This action cannot be undone.': {
        en: 'This action cannot be undone.',
        fr: 'Cette action ne peut pas être annulée.',
        es: 'Esta acción no se puede deshacer.',
        ar: 'لا يمكن التراجع عن هذا الإجراء.'
    },
    'Solidarity': {
        en: 'Solidarity',
        fr: 'Solidarité',
        es: 'Solidaridad',
        ar: 'تضامن'
    },
    'Featured Game': {
        en: 'Featured Game',
        fr: 'Jeu en Vedette',
        es: 'Juego Destacado',
        ar: 'اللعبة المميزة'
    },
    'PC Edition': {
        en: 'PC Edition',
        fr: 'Édition PC',
        es: 'Edición PC',
        ar: 'نسخة الكمبيوتر'
    },
    'Verified Repack': {
        en: 'Verified Repack',
        fr: 'Repack Vérifié',
        es: 'Repack Verificado',
        ar: 'ريباك مفحوص وموثوق'
    },
    'Direct & Fast Download': {
        en: 'Direct & Fast Download',
        fr: 'Téléchargement Direct & Rapide',
        es: 'Descarga Directa y Rápida',
        ar: 'تحميل مباشر وسريع'
    },
    'Audio & Subtitles': {
        en: 'Audio & Subtitles',
        fr: 'Audio & Sous-titres',
        es: 'Audio y Subtítulos',
        ar: 'الصوت والترجمة'
    },
    'Multi-Language': {
        en: 'Multi-Language',
        fr: 'Multilingue',
        es: 'Multilenguaje',
        ar: 'متعدد اللغات'
    },
    'Full Game + All DLCs': {
        en: 'Full Game + All DLCs',
        fr: 'Jeu Complet + Tous les DLC',
        es: 'Juego Completo + Todos los DLCs',
        ar: 'اللعبة كاملة + كافة الإضافات'
    },
    'Virus Free & Tested': {
        en: 'Virus Free & Tested',
        fr: 'Sans Virus & Testé',
        es: 'Sin Virus y Probado',
        ar: 'خالٍ من الفيروسات ومجرّب'
    },
    'Jump to Library': {
        en: 'Jump to Library',
        fr: 'Accéder à la bibliothèque',
        es: 'Ir a la biblioteca',
        ar: 'انتقل إلى المكتبة'
    },
    'Trending Now': {
        en: 'Trending Now',
        fr: 'Tendance actuelle',
        es: 'Tendencia ahora',
        ar: 'الأكثر طلباً الآن'
    },
    'Game Overview': {
        en: 'Game Overview',
        fr: 'Aperçu du jeu',
        es: 'Resumen del juego',
        ar: 'نظرة عامة على اللعبة'
    },
    'Pause Slideshow': {
        en: 'Pause Slideshow',
        fr: 'Mettre en pause',
        es: 'Pausar presentación',
        ar: 'إيقاف التبديل التلقائي'
    },
    'Play Slideshow': {
        en: 'Play Slideshow',
        fr: 'Reprendre la lecture',
        es: 'Reanudar presentación',
        ar: 'تشغيل التبديل التلقائي'
    },
    'Repack by': {
        en: 'Repack by',
        fr: 'Repack par',
        es: 'Repack por',
        ar: 'إعداد ريباك'
    },
    'DODI Repacks': {
        en: 'DODI Repacks',
        fr: 'DODI Repacks',
        es: 'DODI Repacks',
        ar: 'ريبـاك دودي (DODI)'
    },
    'Skidrow & Reloaded': {
        en: 'Skidrow & Reloaded',
        fr: 'Skidrow & Reloaded',
        es: 'Skidrow & Reloaded',
        ar: 'سكيدرو آند ريلودد (Skidrow)'
    },
    'SteamRIP': {
        en: 'SteamRIP',
        fr: 'SteamRIP',
        es: 'SteamRIP',
        ar: 'ستيم ريب (SteamRIP)'
    },
    'Utorrent File + Parts File': {
        en: 'Utorrent File + Parts File',
        fr: 'Fichier Utorrent + Fichiers en parties',
        es: 'Archivo Utorrent + Archivos por partes',
        ar: 'ملف تورنت + أجزاء مقسمة'
    },
    'Utorrent File': {
        en: 'Utorrent File',
        fr: 'Fichier Utorrent',
        es: 'Archivo Utorrent',
        ar: 'ملف تورنت'
    },
    'Files': {
        en: 'Files',
        fr: 'Fichiers',
        es: 'Archivos',
        ar: 'ملفات مباشرة'
    },
    'Utorrent File + Files': {
        en: 'Utorrent File + Files',
        fr: 'Fichier Utorrent + Fichiers directs',
        es: 'Archivo Utorrent + Archivos directos',
        ar: 'ملف تورنت + ملفات مباشرة'
    },
    'Direct Cloud Links': {
        en: 'Direct Cloud Links',
        fr: 'Liens Cloud Directs',
        es: 'Enlaces Directos en la Nube',
        ar: 'سيرفرات سحابية مباشرة'
    },
    'Safe & Ad-free': {
        en: 'Safe & Ad-free',
        fr: 'Sûr & Sans Pub',
        es: 'Seguro y Sin Anuncios',
        ar: 'آمن وبدون إعلانات'
    },
    'Quick Intel': {
        en: 'Quick Intel',
        fr: 'Infos Rapides',
        es: 'Info Rápida',
        ar: 'معلومات سريعة'
    },
    'Review us on': {
        en: 'Review us on',
        fr: 'Évaluez-nous sur',
        es: 'Califícanos en',
        ar: 'قيّمنا على'
    },
    'Review us on Trustpilot': {
        en: 'Review us on Trustpilot',
        fr: 'Évaluez-nous sur Trustpilot',
        es: 'Califícanos en Trustpilot',
        ar: 'قيّمنا على Trustpilot'
    },
    'Support SecretArea for free with a review': {
        en: 'Support SecretArea for free with a review',
        fr: 'Soutenez SecretArea gratuitement avec un avis',
        es: 'Apoya a SecretArea gratis con una reseña',
        ar: 'ادعم SecretArea مجاناً بكتابة تقييم'
    },
    'Blog': { en: 'Blog', fr: 'Blog', es: 'Blog', ar: 'المدونة' },
    'Blog Studio': { en: 'Blog Studio', fr: 'Studio Blog', es: 'Estudio Blog', ar: 'استوديو المقالات' },
    'SecretArea Journal & Guides': { en: 'SecretArea Journal & Guides', fr: 'Journal & Guides SecretArea', es: 'Diario y Guías de SecretArea', ar: 'مجلة وأدلة SecretArea' },
    'Articles, Guides & Technical Intel': { en: 'Articles, Guides & Technical Intel', fr: 'Articles, Guides & Infos Techniques', es: 'Artículos, Guías e Info Técnica', ar: 'المقالات والأدلة والشروحات التقنية' },
    'In-depth PC gaming guides, repack safety checklists, hardware benchmarks, and tutorials crafted for fast answers.': {
        en: 'In-depth PC gaming guides, repack safety checklists, hardware benchmarks, and tutorials crafted for fast answers.',
        fr: 'Guides de jeux PC approfondis, vérifications de repacks, benchmarks matériels et tutoriels clairs.',
        es: 'Guías detalladas de juegos de PC, verificación de repacks, comparativas de hardware y tutoriales claros.',
        ar: 'أدلة شاملة لألعاب الحاسوب، فحص أمان الحزم، مقارنات العتاد، وشروحات تقنية دقيقة وسريعة الفهم.'
    },
    'Search articles...': { en: 'Search articles...', fr: 'Rechercher des articles...', es: 'Buscar artículos...', ar: 'ابحث في المقالات...' },
    'Write Article': { en: 'Write Article', fr: 'Écrire un article', es: 'Escribir artículo', ar: 'كتابة مقال' },
    'All Articles': { en: 'All Articles', fr: 'Tous les articles', es: 'Todos los artículos', ar: 'جميع المقالات' },
    'No articles published yet': { en: 'No articles published yet', fr: 'Aucun article publié pour le moment', es: 'Aún no hay artículos publicados', ar: 'لا توجد مقالات منشورة بعد' },
    'Read Full Article': { en: 'Read Full Article', fr: 'Lire l\'article complet', es: 'Leer artículo completo', ar: 'اقرأ المقال كاملاً' },
    'min read': { en: 'min read', fr: 'min de lecture', es: 'min de lectura', ar: 'دقائق قراءة' },
    'Quick Answer': { en: 'Quick Answer', fr: 'Réponse Rapide', es: 'Respuesta Rápida', ar: 'الإجابة السريعة' },
    'Table of Contents': { en: 'Table of Contents', fr: 'Table des matières', es: 'Tabla de contenidos', ar: 'فهرس المحتويات' },
    'Comparison Table': { en: 'Comparison Table', fr: 'Tableau comparatif', es: 'Tabla comparativa', ar: 'جدول المقارنة' },
    'Pros & Cons': { en: 'Pros & Cons', fr: 'Avantages & Inconvénients', es: 'Pros y Contras', ar: 'المميزات والعيوب' },
    'Pros': { en: 'Pros', fr: 'Avantages', es: 'Ventajas', ar: 'المميزات' },
    'Cons': { en: 'Cons', fr: 'Inconvénients', es: 'Desventajas', ar: 'العيوب' },
    'Step-by-Step Guide': { en: 'Step-by-Step Guide', fr: 'Guide étape par étape', es: 'Guía paso a paso', ar: 'دليل خطوة بخطوة' },
    'FAQ Section': { en: 'FAQ Section', fr: 'Questions fréquentes', es: 'Preguntas frecuentes', ar: 'الأسئلة الشائعة' },
    'Conclusion': { en: 'Conclusion', fr: 'Conclusion', es: 'Conclusión', ar: 'الخلاصة' },
    'About the Author': { en: 'About the Author', fr: 'À propos de l\'auteur', es: 'Sobre el autor', ar: 'عن الكاتب' },
    'Related Articles': { en: 'Related Articles', fr: 'Articles similaires', es: 'Artículos relacionados', ar: 'مقالات ذات صلة' },
    'Popular Posts': { en: 'Popular Posts', fr: 'Articles populaires', es: 'Artículos populares', ar: 'الأكثر قراءة' },
    'Sources & References': { en: 'Sources & References', fr: 'Sources & Références', es: 'Fuentes y Referencias', ar: 'المصادر والمراجع' },
    'Share Article': { en: 'Share Article', fr: 'Partager l\'article', es: 'Compartir artículo', ar: 'مشاركة المقال' },
    'Copy Article URL': { en: 'Copy Article URL', fr: 'Copier le lien', es: 'Copiar enlace', ar: 'نسخ رابط المقال' },
    'Tags': { en: 'Tags', fr: 'Mots-clés', es: 'Etiquetas', ar: 'الوسوم' },
    'Published': { en: 'Published', fr: 'Publié', es: 'Publicado', ar: 'نُشر في' },
    'Updated': { en: 'Updated', fr: 'Mis à jour', es: 'Actualizado', ar: 'آخر تحديث' },
    'Edit Article': { en: 'Edit Article', fr: 'Modifier l\'article', es: 'Editar artículo', ar: 'تعديل المقال' },
    'Blog Studio & SEO Manager': { en: 'Blog Studio & SEO Manager', fr: 'Studio Blog & Gestion SEO', es: 'Estudio Blog y Gestor SEO', ar: 'استوديو المقالات وإدارة السيو' },
    'New Article': { en: 'New Article', fr: 'Nouvel article', es: 'Nuevo artículo', ar: 'مقال جديد' },
    'Load SEO Template': { en: 'Load SEO Template', fr: 'Charger le modèle SEO', es: 'Cargar plantilla SEO', ar: 'تحميل قالب السيو' },
    'View Public Blog': { en: 'View Public Blog', fr: 'Voir le blog public', es: 'Ver blog público', ar: 'عرض المدونة' },
    'Live Preview': { en: 'Live Preview', fr: 'Aperçu en direct', es: 'Vista previa', ar: 'معاينة مباشرة' },
    'Back to Editor': { en: 'Back to Editor', fr: 'Retour à l\'éditeur', es: 'Volver al editor', ar: 'العودة للمحرر' },
    'Save Draft': { en: 'Save Draft', fr: 'Enregistrer brouillon', es: 'Guardar borrador', ar: 'حفظ كمسودة' },
    'Publish Article': { en: 'Publish Article', fr: 'Publier l\'article', es: 'Publicar artículo', ar: 'نشر المقال' },
    'Update Published': { en: 'Update Published', fr: 'Mettre à jour', es: 'Actualizar publicación', ar: 'تحديث المنشور' },
    'Live SEO Progress': { en: 'Live SEO Progress', fr: 'Progression SEO en direct', es: 'Progreso SEO en vivo', ar: 'تقدم السيو المباشر' },
    'Back to Blog': { en: 'Back to Blog', fr: 'Retour au blog', es: 'Volver al blog', ar: 'العودة إلى المدونة' },
    'Article Not Found': { en: 'Article Not Found', fr: 'Article introuvable', es: 'Artículo no encontrado', ar: 'المقال غير موجود' },
    'Needs Work': { en: 'Needs Work', fr: 'À améliorer', es: 'Necesita mejoras', ar: 'يحتاج تحسيناً' },
    'Strong': { en: 'Strong', fr: 'Solide', es: 'Fuerte', ar: 'قوي' },
    'SEO Ready': { en: 'SEO Ready', fr: 'Prêt pour le SEO', es: 'Listo para SEO', ar: 'جاهز للأرشفة' },
    'Scheduled': { en: 'Scheduled', fr: 'Programmé', es: 'Programado', ar: 'مجدول' },
    'Schedule': { en: 'Schedule', fr: 'Programmer', es: 'Programar', ar: 'جدولة' },
    'Confirm Schedule': { en: 'Confirm Schedule', fr: 'Confirmer la programmation', es: 'Confirmar programación', ar: 'تأكيد الجدولة' },
    'Schedule Automatic Publish Date & Time': { en: 'Schedule Automatic Publish Date & Time', fr: 'Programmer la publication automatique', es: 'Programar publicación automática', ar: 'جدولة موعد النشر التلقائي' },
    'Auto-Save On': { en: 'Auto-Save On', fr: 'Sauvegarde auto activée', es: 'Autoguardado activo', ar: 'الحفظ التلقائي مفعل' },
    'Auto-Save Off': { en: 'Auto-Save Off', fr: 'Sauvegarde auto désactivée', es: 'Autoguardado desactivado', ar: 'الحفظ التلقائي متوقف' },
    'Auto-saving...': { en: 'Auto-saving...', fr: 'Sauvegarde...', es: 'Guardando...', ar: 'جاري الحفظ...' },
    'Auto-saved': { en: 'Auto-saved', fr: 'Sauvegardé', es: 'Guardado', ar: 'تم الحفظ تلقائياً' },
    'Saved locally': { en: 'Saved locally', fr: 'Sauvegardé localement', es: 'Guardado localmente', ar: 'محفوظ محلياً' },
    'Restore Draft': { en: 'Restore Draft', fr: 'Restaurer le brouillon', es: 'Restaurar borrador', ar: 'استعادة المسودة' },
    'Dismiss': { en: 'Dismiss', fr: 'Ignorer', es: 'Descartar', ar: 'تجاهل' },
    'Write': { en: 'Write', fr: 'Écrire', es: 'Escribir', ar: 'كتابة' },
    'Split': { en: 'Split', fr: 'Divisé', es: 'Dividido', ar: 'تقسيم' },
    'Preview': { en: 'Preview', fr: 'Aperçu', es: 'Vista previa', ar: 'معاينة' },
    'Insert': { en: 'Insert', fr: 'Insérer', es: 'Insertar', ar: 'إدراج' },
    'Words': { en: 'Words', fr: 'Mots', es: 'Palabras', ar: 'كلمات' },
    'Checklist': { en: 'Checklist', fr: 'Liste de contrôle', es: 'Lista de verificación', ar: 'قائمة تحقق' },
    'Divider': { en: 'Divider', fr: 'Séparateur', es: 'Divisor', ar: 'فاصل' },
    'Rich Text / MD': { en: 'Rich Text / MD', fr: 'Texte riche / MD', es: 'Texto enriquecido / MD', ar: 'نص منسق / ماركداون' },
    'Heading (H1–H6)': { en: 'Heading (H1–H6)', fr: 'Titre (H1–H6)', es: 'Encabezado (H1–H6)', ar: 'عنوان (H1–H6)' },
    'Duplicate Block': { en: 'Duplicate Block', fr: 'Dupliquer le bloc', es: 'Duplicar bloque', ar: 'تكرار الكتلة' },
    'Fullscreen Mode': { en: 'Fullscreen Mode', fr: 'Plein écran', es: 'Pantalla completa', ar: 'ملء الشاشة' },
    'Exit Fullscreen': { en: 'Exit Fullscreen', fr: 'Quitter le plein écran', es: 'Salir de pantalla completa', ar: 'إنهاء ملء الشاشة' },
    'Add Section': { en: 'Add Section', fr: 'Ajouter une section', es: 'Añadir sección', ar: 'إضافة قسم' },
    'Add Section Below': { en: 'Add Section Below', fr: 'Ajouter une section dessous', es: 'Añadir sección debajo', ar: 'إضافة قسم أسفله' },
    'Below': { en: 'Below', fr: 'Dessous', es: 'Debajo', ar: 'أسفله' },
    'Collapse All': { en: 'Collapse All', fr: 'Tout réduire', es: 'Contraer todo', ar: 'طي الكل' },
    'Expand All': { en: 'Expand All', fr: 'Tout développer', es: 'Expandir todo', ar: 'توسيع الكل' },
    'Expand Section': { en: 'Expand Section', fr: 'Développer la section', es: 'Expandir sección', ar: 'توسيع القسم' },
    'blocks inside': { en: 'blocks inside', fr: 'blocs à l\'intérieur', es: 'bloques dentro', ar: 'عناصر بالداخل' },
    'Quickly append a new section with your chosen heading level': {
        en: 'Quickly append a new section with your chosen heading level',
        fr: 'Ajoutez rapidement une nouvelle section avec le niveau de titre choisi',
        es: 'Añade rápidamente una nueva sección con el nivel de título elegido',
        ar: 'أضف قسماً جديداً بسرعة بمستوى العنوان الذي تختاره'
    },
    'Reviews & Scores': { en: 'Reviews & Scores', fr: 'Notes & Critiques', es: 'Reseñas y Puntuaciones', ar: 'التقييمات والمراجعات' },
    'Reviews & Stores': { en: 'Reviews & Stores', fr: 'Notes & Boutiques', es: 'Reseñas y Tiendas', ar: 'التقييمات والمتاجر' },
    'Critic Reviews': { en: 'Critic Reviews', fr: 'Avis des critiques', es: 'Reseñas de críticos', ar: 'تقييمات النقاد' },
    'User Reviews': { en: 'User Reviews', fr: 'Avis des joueurs', es: 'Reseñas de usuarios', ar: 'تقييمات اللاعبين' },
    'Ratings': { en: 'Ratings', fr: 'Notes', es: 'Valoraciones', ar: 'تقييم' },
    'Critic reviews are not available yet': { en: 'Critic reviews are not available yet', fr: 'Aucun avis critique disponible pour le moment', es: 'Las reseñas de críticos aún no están disponibles', ar: 'تقييمات النقاد غير متوفرة بعد' },
    'User reviews are not available yet': { en: 'User reviews are not available yet', fr: 'Aucun avis joueur disponible pour le moment', es: 'Las reseñas de usuarios aún no están disponibles', ar: 'تقييمات اللاعبين غير متوفرة بعد' },
    'Universal Acclaim': { en: 'Universal Acclaim', fr: 'Acclamation universelle', es: 'Aclamación universal', ar: 'إشادة عالمية' },
    'Mixed or Favorable': { en: 'Mixed or Favorable', fr: 'Mitigé ou favorable', es: 'Mixto o favorable', ar: 'متوسط أو جيد' },
    'Unfavorable': { en: 'Unfavorable', fr: 'Défavorable', es: 'Desfavorable', ar: 'سلبي' },
    'Where to Buy': { en: 'Where to Buy', fr: 'Où acheter', es: 'Dónde comprar', ar: 'أماكن الشراء' },
    'View All Buy Options': { en: 'View All Buy Options', fr: 'Voir toutes les offres', es: 'Ver todas las opciones', ar: 'عرض جميع خيارات الشراء' },
    'Hide Extra Buy Options': { en: 'Hide Extra Buy Options', fr: 'Masquer les offres supplémentaires', es: 'Ocultar opciones extra', ar: 'إخفاء خيارات الشراء الإضافية' },
    'on': { en: 'on', fr: 'sur', es: 'en', ar: 'على' },
    'Check Price': { en: 'Check Price', fr: 'Voir le prix', es: 'Ver precio', ar: 'عرض السعر' },
    'Show on Article': { en: 'Show on Article', fr: 'Afficher dans l\'article', es: 'Mostrar en el artículo', ar: 'عرض في المقال' },
    'Quick Add Platform Store': { en: 'Quick Add Platform Store', fr: 'Ajout rapide de boutique', es: 'Añadir tienda rápidamente', ar: 'إضافة متجر منصة بسرعة' },
    'Custom Store': { en: 'Custom Store', fr: 'Boutique personnalisée', es: 'Tienda personalizada', ar: 'متجر مخصص' },
    'Affiliate URL': { en: 'Affiliate URL', fr: 'Lien d\'affiliation', es: 'URL de afiliado', ar: 'رابط الإحالة (Affiliate)' },
    'Critic Score': { en: 'Critic Score', fr: 'Note Critique', es: 'Puntuación Crítica', ar: 'تقييم النقاد' },
    'User Score': { en: 'User Score', fr: 'Note Joueurs', es: 'Puntuación Usuarios', ar: 'تقييم اللاعبين' },
    'No reviews yet': { en: 'No reviews yet', fr: 'Aucun avis pour le moment', es: 'Sin reseñas todavía', ar: 'لا توجد مراجعات بعد' },
    'Score (0–100, blank = auto)': { en: 'Score (0–100, blank = auto)', fr: 'Note (0–100, vide = auto)', es: 'Nota (0–100, vacío = auto)', ar: 'النتيجة (0–100، فارغ = تلقائي)' },
    'Verdict Label (Optional)': { en: 'Verdict Label (Optional)', fr: 'Verdict (Optionnel)', es: 'Veredicto (Opcional)', ar: 'وصف التقييم (اختياري)' },
    '85+ Green · 45–84 Orange · Under 45 Red · Blank = auto from counts or --': {
        en: '85+ Green · 45–84 Orange · Under 45 Red · Blank = auto from counts or --',
        fr: '85+ Vert · 45–84 Orange · <45 Rouge · Vide = calcul auto ou --',
        es: '85+ Verde · 45–84 Naranja · <45 Rojo · Vacío = auto o --',
        ar: '85+ أخضر · 45–84 برتقالي · أقل من 45 أحمر · فارغ = حساب تلقائي أو --'
    },
    'Reviews Section Title': { en: 'Reviews Section Title', fr: 'Titre des critiques', es: 'Título de reseñas', ar: 'عنوان قسم التقييمات' },
    'Critic & User Reviews (Optional)': { en: 'Critic & User Reviews (Optional)', fr: 'Critiques & Avis joueurs (Optionnel)', es: 'Reseñas de críticos y usuarios (Opcional)', ar: 'مراجعات النقاد واللاعبين (اختياري)' },
    'Where to Buy & Platform Affiliate Links (Optional)': { en: 'Where to Buy & Platform Affiliate Links (Optional)', fr: 'Où acheter & Liens affiliés (Optionnel)', es: 'Dónde comprar y enlaces de afiliado (Opcional)', ar: 'أماكن الشراء وروابط الإحالة للمنصات (اختياري)' },
    'Add PlayStation Store, Xbox Store, Steam Store, Epic Games Store, GOG, Amazon, or custom affiliate links.': {
        en: 'Add PlayStation Store, Xbox Store, Steam Store, Epic Games Store, GOG, Amazon, or custom affiliate links.',
        fr: 'Ajoutez PlayStation Store, Xbox Store, Steam, Epic Games, GOG, Amazon ou des boutiques personnalisées.',
        es: 'Añade PlayStation Store, Xbox Store, Steam, Epic Games, GOG, Amazon o tiendas personalizadas.',
        ar: 'أضف متاجر PlayStation وXbox وSteam وEpic Games وGOG وAmazon أو أي متجر مخصص مع رابط الإحالة.'
    },
    'Section Heading': { en: 'Section Heading', fr: 'Titre de section', es: 'Título de sección', ar: 'عنوان القسم' },
    'Show Initially Before "View All Buy Options"': { en: 'Show Initially Before "View All Buy Options"', fr: 'Afficher avant "Voir toutes les offres"', es: 'Mostrar antes de "Ver todas las opciones"', ar: 'العدد المعروض قبل زر "عرض جميع خيارات الشراء"' },
    'Display Badge': { en: 'Display Badge', fr: 'Badge affiché', es: 'Etiqueta de plataforma', ar: 'اسم المنصة المعروض' },
    'Price': { en: 'Price', fr: 'Prix', es: 'Precio', ar: 'السعر' },
    'Store Name': { en: 'Store Name', fr: 'Nom du magasin', es: 'Nombre de la tienda', ar: 'اسم المتجر' },
    'Discount Tag (Optional)': { en: 'Discount Tag (Optional)', fr: 'Badge promo (Optionnel)', es: 'Etiqueta descuento (Opcional)', ar: 'وسم الخصم (اختياري)' },
    'Category Hierarchy & Icon': { en: 'Category Hierarchy & Icon', fr: 'Catégorie & Icône', es: 'Categorías e Icono', ar: 'التصنيف الرئيسي والفرعي والأيقونة' },
    'Main Category': { en: 'Main Category', fr: 'Catégorie principale', es: 'Categoría principal', ar: 'التصنيف الرئيسي' },
    'Sub-Category': { en: 'Sub-Category', fr: 'Sous-catégorie', es: 'Subcategoría', ar: 'التصنيف الفرعي' },
    'Category Icon URL': { en: 'Category Icon URL', fr: 'URL de l\'icône', es: 'URL del icono', ar: 'رابط أيقونة التصنيف' },
    'Displayed inside the Blog Menu bar, Mega Menu, Dropdowns, and article badges.': {
        en: 'Displayed inside the Blog Menu bar, Mega Menu, Dropdowns, and article badges.',
        fr: 'Affiché dans le menu du blog, le méga-menu, les menus déroulants et les badges.',
        es: 'Se muestra en el menú del blog, mega menú, desplegables y etiquetas.',
        ar: 'يظهر في شريط قائمة المدونة، والقائمة الضخمة (Mega Menu)، والقوائم المنسدلة وشارات المقالات.'
    },
    'Reuse existing icon': { en: 'Reuse existing icon', fr: 'Réutiliser une icône', es: 'Reutilizar icono', ar: 'استخدام أيقونة محفوظة' },
    'Optional': { en: 'Optional', fr: 'Optionnel', es: 'Opcional', ar: 'اختياري' },
    'Clear': { en: 'Clear', fr: 'Effacer', es: 'Limpiar', ar: 'مسح' },
    'Mega Menu': { en: 'Mega Menu', fr: 'Méga Menu', es: 'Mega Menú', ar: 'القائمة الشاملة' },
    'Sub-Categories': { en: 'Sub-Categories', fr: 'Sous-catégories', es: 'Subcategorías', ar: 'التصنيفات الفرعية' },
    'Categories': { en: 'Categories', fr: 'Catégories', es: 'Categorías', ar: 'التصنيفات' },
    'All': { en: 'All', fr: 'Tout', es: 'Todo', ar: 'الكل' },
    'Smart search articles, topics, keywords...': {
        en: 'Smart search articles, topics, keywords...',
        fr: 'Recherche intelligente d\'articles, sujets, mots-clés...',
        es: 'Búsqueda inteligente de artículos, temas...',
        ar: 'بحث ذكي في المقالات والمواضيع والكلمات المفتاحية...'
    },
    'Clear search': { en: 'Clear search', fr: 'Effacer la recherche', es: 'Limpiar búsqueda', ar: 'مسح البحث' },
    'Matching Categories': { en: 'Matching Categories', fr: 'Catégories correspondantes', es: 'Categorías coincidentes', ar: 'التصنيفات المطابقة' },
    'No matching articles found for': { en: 'No matching articles found for', fr: 'Aucun article trouvé pour', es: 'No se encontraron artículos para', ar: 'لم يتم العثور على مقالات مطابقة لـ' },
    'Show all matching articles': { en: 'Show all matching articles', fr: 'Voir tous les résultats', es: 'Ver todos los resultados', ar: 'عرض جميع المقالات المطابقة' },
    'Explore Categories & Sub-Categories': {
        en: 'Explore Categories & Sub-Categories',
        fr: 'Explorer Catégories & Sous-catégories',
        es: 'Explorar Categorías y Subcategorías',
        ar: 'استكشف التصنيفات الرئيسية والفرعية'
    },
    'View All Articles': { en: 'View All Articles', fr: 'Voir tous les articles', es: 'Ver todos los artículos', ar: 'عرض جميع المقالات' },
    'No categories published yet.': { en: 'No categories published yet.', fr: 'Aucune catégorie publiée.', es: 'Aún no hay categorías publicadas.', ar: 'لا توجد تصنيفات منشورة بعد.' },
    'Latest Highlights': { en: 'Latest Highlights', fr: 'À la une', es: 'Últimos destacados', ar: 'أحدث المقالات المميزة' },
    'Toggle Sub-Categories': { en: 'Toggle Sub-Categories', fr: 'Afficher sous-catégories', es: 'Mostrar subcategorías', ar: 'تبديل التصنيفات الفرعية' },
    'Previous': { en: 'Previous', fr: 'Préc.', es: 'Ant.', ar: 'السابق' },
    'articles': { en: 'articles', fr: 'articles', es: 'artículos', ar: 'مقالاً' },
    'Open Blog Studio': { en: 'Open Blog Studio', fr: 'Ouvrir Studio Blog', es: 'Abrir Estudio Blog', ar: 'فتح استوديو المقالات' },
    'Article Placement': { en: 'Article Placement', fr: 'Position dans l\'article', es: 'Posición en el artículo', ar: 'موقع القسم في المقال' },
    'Place Position Inside Article': { en: 'Place Position Inside Article', fr: 'Choisir la position dans l\'article', es: 'Elegir posición en el artículo', ar: 'اختر موضع القسم داخل المقال' },
    'Before Section 1 (Top)': { en: 'Before Section 1 (Top)', fr: 'Avant la section 1 (Haut)', es: 'Antes de la sección 1 (Arriba)', ar: 'قبل القسم 1 (الأعلى)' },
    'After Section': { en: 'After Section', fr: 'Après la section', es: 'Después de la sección', ar: 'بعد القسم' },
    'After All Sections (Bottom)': { en: 'After All Sections (Bottom)', fr: 'Après toutes les sections (Bas)', es: 'Después de todas las secciones (Abajo)', ar: 'بعد جميع الأقسام (الأسفل)' },
    'Move Up in Article Flow': { en: 'Move Up in Article Flow', fr: 'Monter dans l\'ordre de l\'article', es: 'Subir en el orden del artículo', ar: 'تحريك للأعلى في ترتيب المقال' },
    'Move Down in Article Flow': { en: 'Move Down in Article Flow', fr: 'Descendre dans l\'ordre de l\'article', es: 'Bajar en el orden del artículo', ar: 'تحريك للأسفل في ترتيب المقال' },
    'Article Flow & Section Placement (Drag & Drop)': {
        en: 'Article Flow & Section Placement (Drag & Drop)',
        fr: 'Ordre de l\'article & placement des sections (Glisser-déposer)',
        es: 'Orden del artículo y ubicación de secciones (Arrastrar y soltar)',
        ar: 'ترتيب المقال ومواقع الأقسام (سحب وإفلات)'
    },
    'Drag any Main Section, Comparison Table, Pros & Cons, Steps, Reviews, Where to Buy, or FAQ to place it anywhere inside your article.': {
        en: 'Drag any Main Section, Comparison Table, Pros & Cons, Steps, Reviews, Where to Buy, or FAQ to place it anywhere inside your article.',
        fr: 'Glissez une section, un tableau comparatif, avantages/inconvénients, étapes, notes, où acheter ou FAQ où vous le souhaitez.',
        es: 'Arrastra cualquier sección, tabla comparativa, pros y contras, pasos, reseñas, dónde comprar o FAQ a cualquier lugar del artículo.',
        ar: 'اسحب أي قسم رئيسي أو جدول مقارنة أو مميزات وعيوب أو خطوات أو تقييمات أو أماكن الشراء أو أسئلة شائعة لوضعه في أي مكان بالمقال.'
    },
    'Hide': { en: 'Hide', fr: 'Masquer', es: 'Ocultar', ar: 'إخفاء' },
    'Show': { en: 'Show', fr: 'Afficher', es: 'Mostrar', ar: 'إظهار' },
    'Off': { en: 'Off', fr: 'Désactivé', es: 'Desactivado', ar: 'معطّل' },
    'Edit': { en: 'Edit', fr: 'Modifier', es: 'Editar', ar: 'تعديل' },
    'Move Up': { en: 'Move Up', fr: 'Monter', es: 'Subir', ar: 'تحريك للأعلى' },
    'Move Down': { en: 'Move Down', fr: 'Descendre', es: 'Bajar', ar: 'تحريك للأسفل' },
    'Explore SecretArea': { en: 'Explore SecretArea', fr: 'Explorer SecretArea', es: 'Explorar SecretArea', ar: 'استكشف SecretArea' },
    'Access verified PC game repacks, PS5 releases, Hypervisor runtimes, and join our community.': {
        en: 'Access verified PC game repacks, PS5 releases, Hypervisor runtimes, and join our community.',
        fr: 'Accédez aux repacks PC vérifiés, sorties PS5, runtimes Hypervisor et rejoignez notre communauté.',
        es: 'Accede a repacks de PC verificados, lanzamientos de PS5, runtimes Hypervisor y únete a la comunidad.',
        ar: 'تصفح ألعاب الحاسوب الموثوقة وإصدارات PS5 وأدوات Hypervisor وانضم إلى مجتمعنا.'
    },
    'Browse Games Catalog': { en: 'Browse Games Catalog', fr: 'Parcourir le catalogue', es: 'Explorar catálogo de juegos', ar: 'تصفح مكتبة الألعاب' },
    'Join Our Discord': { en: 'Join Our Discord', fr: 'Rejoindre Discord', es: 'Únete a nuestro Discord', ar: 'انضم إلى ديسكورد' },
    'Compose': { en: 'Compose', fr: 'Visuel', es: 'Visual', ar: 'المحرر المرئي' },
    'HTML View': { en: 'HTML View', fr: 'Vue HTML', es: 'Vista HTML', ar: 'عرض HTML' },
    'Live HTML Viewer': { en: 'Live HTML Viewer', fr: 'Visionneuse HTML en direct', es: 'Visor HTML en vivo', ar: 'عارض HTML المباشر' },
    'HTML Viewer & Manual': { en: 'HTML Viewer & Manual', fr: 'Visionneuse & HTML Manuel', es: 'Visor HTML y Manual', ar: 'عارض HTML والمقال اليدوي' },
    'HTML / Viewer': { en: 'HTML / Viewer', fr: 'HTML / Visionneuse', es: 'HTML / Visor', ar: 'كتلة HTML / العارض' },
    'Rich Text / Compose': { en: 'Rich Text / Compose', fr: 'Texte riche / Visuel', es: 'Texto enriquecido', ar: 'نص منسق / مرئي' },
    'Format HTML': { en: 'Format HTML', fr: 'Formater HTML', es: 'Formatear HTML', ar: 'تنسيق HTML' },
    'Card Snippet': { en: 'Card Snippet', fr: 'Bloc Carte', es: 'Tarjeta HTML', ar: 'قالب بطاقة' },
    'HTML Viewer & Manual HTML Article': {
        en: 'HTML Viewer & Manual HTML Article',
        fr: 'Visionneuse HTML & Article HTML Manuel',
        es: 'Visor HTML y Artículo HTML Manual',
        ar: 'عارض HTML وكتابة المقال يدوياً بـ HTML'
    },
    'Inspect the complete article HTML or write/paste your own full manual HTML article with live preview.': {
        en: 'Inspect the complete article HTML or write/paste your own full manual HTML article with live preview.',
        fr: 'Inspectez le HTML complet ou rédigez/collez votre article HTML manuel avec aperçu en direct.',
        es: 'Inspecciona el HTML completo del artículo o escribe/pega tu propio artículo HTML manual.',
        ar: 'اعرض كود HTML الكامل للمقال أو اكتب/الصق مقالاً كاملاً يدوياً بصيغة HTML مع معاينة حية.'
    },
    'HTML Code': { en: 'HTML Code', fr: 'Code HTML', es: 'Código HTML', ar: 'كود HTML' },
    'HTML Viewer': { en: 'HTML Viewer', fr: 'Visionneuse HTML', es: 'Visor HTML', ar: 'عارض HTML' },
    'Structured Sections Mode (Default)': {
        en: 'Structured Sections Mode (Default)',
        fr: 'Mode Sections Structurées (Par défaut)',
        es: 'Modo Secciones Estructuradas (Predeterminado)',
        ar: 'وضع الأقسام المنظمة (الافتراضي)'
    },
    'Public article renders from Sections & Rich Blocks. Here you can inspect, copy, or export the generated HTML.': {
        en: 'Public article renders from Sections & Rich Blocks. Here you can inspect, copy, or export the generated HTML.',
        fr: 'L\'article s\'affiche depuis les sections et blocs. Ici vous pouvez inspecter, copier ou exporter le HTML.',
        es: 'El artículo se muestra desde las secciones. Aquí puedes inspeccionar, copiar o exportar el HTML.',
        ar: 'يظهر المقال من الأقسام والكتل، ويمكنك هنا فحص أو نسخ أو تنزيل كود HTML الناتج.'
    },
    'Manual Full HTML Article Mode': {
        en: 'Manual Full HTML Article Mode',
        fr: 'Mode Article HTML Manuel Complet',
        es: 'Modo Artículo HTML Manual Completo',
        ar: 'وضع المقال الكامل يدوياً بـ HTML'
    },
    'Write or paste complete manual HTML below — headings auto-sync to Table of Contents.': {
        en: 'Write or paste complete manual HTML below — headings auto-sync to Table of Contents.',
        fr: 'Rédigez ou collez votre HTML complet ci-dessous — les titres se synchronisent avec le sommaire.',
        es: 'Escribe o pega HTML manual completo abajo; los encabezados se sincronizan con la tabla de contenidos.',
        ar: 'اكتب أو الصق كود HTML الكامل أدناه — تتم مزامنة العناوين تلقائياً مع فهرس المحتويات.'
    },
    'Sync From Sections': { en: 'Sync From Sections', fr: 'Importer des sections', es: 'Importar de secciones', ar: 'جلب من الأقسام' },
    'Convert HTML to Sections': { en: 'Convert HTML to Sections', fr: 'Convertir en sections', es: 'Convertir a secciones', ar: 'تحويل إلى أقسام منظمة' },
    'Edit Manually in HTML': { en: 'Edit Manually in HTML', fr: 'Éditer en HTML manuel', es: 'Editar en HTML manual', ar: 'تحرير المقال يدوياً بـ HTML' },
    'Copy HTML': { en: 'Copy HTML', fr: 'Copier HTML', es: 'Copiar HTML', ar: 'نسخ HTML' },
    'Text Color': { en: 'Text Color', fr: 'Couleur du texte', es: 'Color de texto', ar: 'لون النص' },
    'Highlight Color': { en: 'Highlight Color', fr: 'Surlignage', es: 'Resaltado', ar: 'تظليل النص' },
    'Clear Formatting': { en: 'Clear Formatting', fr: 'Effacer le formatage', es: 'Limpiar formato', ar: 'مسح التنسيق' },
    'Find in HTML': { en: 'Find in HTML', fr: 'Rechercher dans HTML', es: 'Buscar en HTML', ar: 'بحث داخل HTML' },
    'Format / Beautify HTML': { en: 'Format / Beautify HTML', fr: 'Formater HTML', es: 'Formatear HTML', ar: 'تنسيق وترتيب HTML' },
    'Toggle Split HTML Viewer': { en: 'Toggle Split HTML Viewer', fr: 'Visionneuse HTML divisée', es: 'Visor HTML dividido', ar: 'عرض الكود والعارض معاً' },
    'Find Next': { en: 'Find Next', fr: 'Suivant', es: 'Siguiente', ar: 'التالي' },
    'Normal': { en: 'Normal', fr: 'Normal', es: 'Normal', ar: 'نص عادي' },
    'Active': { en: 'Active', fr: 'Actif', es: 'Activo', ar: 'نشط' },
    'Live Rendered Output Preview': { en: 'Live Rendered Output Preview', fr: 'Aperçu du rendu en direct', es: 'Vista previa en vivo', ar: 'معاينة النتيجة المباشرة' },
    'Insert Image URL': { en: 'Insert Image URL', fr: 'Insérer une image', es: 'Insertar imagen', ar: 'إدراج رابط صورة' },
    'Insert Video': { en: 'Insert Video', fr: 'Insérer une vidéo', es: 'Insertar video', ar: 'إدراج فيديو' },
    'Insert Link': { en: 'Insert Link', fr: 'Insérer un lien', es: 'Insertar enlace', ar: 'إدراج رابط' },
    'Search inside HTML code...': { en: 'Search inside HTML code...', fr: 'Rechercher dans le HTML...', es: 'Buscar en el código HTML...', ar: 'ابحث داخل كود HTML...' },
    'matches': { en: 'matches', fr: 'résultats', es: 'coincidencias', ar: 'نتيجة' },
    'Converted manual HTML into structured sections!': {
        en: 'Converted manual HTML into structured sections!',
        fr: 'HTML manuel converti en sections structurées !',
        es: '¡HTML manual convertido a secciones estructuradas!',
        ar: 'تم تحويل كود HTML اليدوي إلى أقسام منظمة بنجاح!'
    },
    'Could not parse HTML into sections.': {
        en: 'Could not parse HTML into sections.',
        fr: 'Impossible d\'analyser le HTML en sections.',
        es: 'No se pudo analizar el HTML en secciones.',
        ar: 'تعذر تحليل كود HTML إلى أقسام.'
    },
    'Live HTML output appears here...': {
        en: 'Live HTML output appears here...',
        fr: 'L\'aperçu HTML en direct apparaît ici...',
        es: 'La salida HTML en vivo aparecerá aquí...',
        ar: 'سيظهر عرض HTML المباشر هنا...'
    },
    'HTML output preview will render here.': {
        en: 'HTML output preview will render here.',
        fr: 'L\'aperçu du rendu HTML s\'affichera ici.',
        es: 'La vista previa HTML se mostrará aquí.',
        ar: 'ستظهر معاينة كود HTML هنا.'
    },
    'HTML preview will appear here as you type...': {
        en: 'HTML preview will appear here as you type...',
        fr: 'L\'aperçu HTML apparaîtra ici pendant la frappe...',
        es: 'La vista previa HTML aparecerá aquí mientras escribes...',
        ar: 'ستظهر معاينة HTML هنا أثناء الكتابة...'
    },
    'Preview will appear here as you type...': {
        en: 'Preview will appear here as you type...',
        fr: 'L\'aperçu apparaîtra ici pendant la frappe...',
        es: 'La vista previa aparecerá aquí mientras escribes...',
        ar: 'ستظهر المعاينة هنا أثناء الكتابة...'
    },
    'Remove Link': { en: 'Remove Link', fr: 'Supprimer le lien', es: 'Quitar enlace', ar: 'إزالة الرابط' },
    'Unlink': { en: 'Unlink', fr: 'Délier', es: 'Desenlazar', ar: 'إزالة الرابط' },
    'Reset Color': { en: 'Reset Color', fr: 'Réinitialiser la couleur', es: 'Restablecer color', ar: 'إزالة لون النص' },
    'Remove Highlight': { en: 'Remove Highlight', fr: 'Supprimer le surlignage', es: 'Quitar resaltado', ar: 'إزالة التظليل' },
    'Custom': { en: 'Custom', fr: 'Personnalisé', es: 'Personalizado', ar: 'مخصص' },
    'Update': { en: 'Update', fr: 'Mettre à jour', es: 'Actualizar', ar: 'تحديث' },
    'Undo': { en: 'Undo', fr: 'Annuler', es: 'Deshacer', ar: 'تراجع' },
    'Redo': { en: 'Redo', fr: 'Rétablir', es: 'Rehacer', ar: 'إعادة' },
    'Code': { en: 'Code', fr: 'Code', es: 'Código', ar: 'الكود' },
    'Viewer': { en: 'Viewer', fr: 'Visionneuse', es: 'Visor', ar: 'العارض' },
    'SEO Checklist': { en: 'SEO Checklist', fr: 'Liste SEO', es: 'Lista SEO', ar: 'قائمة السيو' },
    'HTML + CSS Card Grid': { en: 'HTML + CSS Card Grid', fr: 'Grille de cartes HTML + CSS', es: 'Cuadrícula HTML + CSS', ar: 'بطاقات HTML + CSS' }
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>(() => {
        const stored = localStorage.getItem('app_language') as Language;
        return stored || 'en';
    });

    useEffect(() => {
        localStorage.setItem('app_language', language);
        const dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = language;
        
        if (language === 'ar') {
            document.documentElement.classList.add('font-arabic');
        } else {
            document.documentElement.classList.remove('font-arabic');
        }

    }, [language]);

    const t = (key: string): string => {
        if (translations[key] && translations[key][language]) {
            return translations[key][language];
        }
        return key; // Fallback to key
    };

    const dir = language === 'ar' ? 'rtl' : 'ltr';

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
