import type { Language } from '../../contexts/LanguageContext';
import type { LinuxGuideLocaleContent } from '../linuxGuideTypes';
import { LINUX_GUIDE_EN } from './en';
import { LINUX_GUIDE_FR } from './fr';
import { LINUX_GUIDE_ES } from './es';
import { LINUX_GUIDE_AR } from './ar';

export const LINUX_GUIDE_CONTENT: Record<Language, LinuxGuideLocaleContent> = {
  en: LINUX_GUIDE_EN,
  fr: LINUX_GUIDE_FR,
  es: LINUX_GUIDE_ES,
  ar: LINUX_GUIDE_AR,
};
