import type { Lang } from './ui';

export const social: Record<Lang, { label: string; title: string; text: string; cta: string; rss: string }> = {
  en: { label: 'Instagram', title: 'Daily depth, in your feed', text: 'Short reflections on the shadow, dreams and individuation — every day on Instagram.', cta: 'Follow @theradicaloptimism', rss: 'RSS feed' },
  tr: { label: 'Instagram', title: 'Her gün biraz derinlik', text: 'Gölge, rüyalar ve bireyleşme üzerine kısa düşünceler — her gün Instagram’da.', cta: '@theradicaloptimism’i takip et', rss: 'RSS akışı' },
  de: { label: 'Instagram', title: 'Tägliche Tiefe in deinem Feed', text: 'Kurze Gedanken über Schatten, Träume und Individuation — jeden Tag auf Instagram.', cta: '@theradicaloptimism folgen', rss: 'RSS-Feed' },
  fr: { label: 'Instagram', title: 'De la profondeur, chaque jour', text: 'De courtes réflexions sur l’ombre, les rêves et l’individuation — chaque jour sur Instagram.', cta: 'Suivre @theradicaloptimism', rss: 'Flux RSS' },
  pt: { label: 'Instagram', title: 'Profundidade diária no teu feed', text: 'Reflexões curtas sobre a sombra, os sonhos e a individuação — todos os dias no Instagram.', cta: 'Seguir @theradicaloptimism', rss: 'Feed RSS' },
  es: { label: 'Instagram', title: 'Profundidad diaria en tu feed', text: 'Reflexiones breves sobre la sombra, los sueños y la individuación — cada día en Instagram.', cta: 'Seguir a @theradicaloptimism', rss: 'Feed RSS' },
};
