import type { Lang } from './ui';

// Search-focused titles/descriptions, built from docs/keywords.md.
export const seo: Record<Lang, { homeTitle: string; homeDesc: string; blogTitle: string; blogDesc: string; topicsLabel: string; topicsTitle: string; topics: string[] }> = {
  en: {
    homeTitle: 'Jungian Psychology & Carl Jung — Shadow Work, Archetypes | Jungian.it',
    homeDesc: 'Carl Jung’s depth psychology made practical: shadow work, archetypes, the dark night of the soul, synchronicity and individuation. Free program and 1:1 sessions.',
    blogTitle: 'Carl Jung Blog — Shadow Work, Dark Night of the Soul, Archetypes',
    blogDesc: 'New Jungian articles twice a day: shadow work prompts, dark night of the soul stages, Jung’s archetypes, synchronicity, Jung’s books and spirituality.',
    topicsLabel: 'Explore', topicsTitle: 'What people ask about Carl Jung',
    topics: ['Shadow work', 'Dark night of the soul', 'Jung’s archetypes', 'Synchronicity', 'Collective unconscious', 'Individuation', 'Anima & Animus', 'Carl Jung books', 'Jungian spirituality'],
  },
  tr: {
    homeTitle: 'Carl Jung ve Jungiyen Psikoloji — Gölge Çalışması, Arketipler | Jungian.it',
    homeDesc: 'Carl Jung’un derinlik psikolojisi: gölge çalışması nasıl yapılır, ruhun karanlık gecesi, arketipler, eşzamanlılık ve bireyleşme. Ücretsiz program ve bire bir seans.',
    blogTitle: 'Carl Jung Blogu — Gölge Çalışması, Ruhun Karanlık Gecesi, Arketipler',
    blogDesc: 'Günde iki yeni Jung yazısı: gölge çalışması soruları, ruhun karanlık gecesi nedir, Jung arketipleri, eşzamanlılık, Carl Jung kitapları ve spiritüellik.',
    topicsLabel: 'Keşfet', topicsTitle: 'Carl Jung hakkında en çok merak edilenler',
    topics: ['Gölge çalışması', 'Ruhun karanlık gecesi', 'Jung arketipleri', 'Eşzamanlılık', 'Kolektif bilinçdışı', 'Bireyleşme', 'Anima ve Animus', 'Carl Jung kitapları', 'Jung ve spiritüellik'],
  },
  de: {
    homeTitle: 'C.G. Jung & Tiefenpsychologie — Schattenarbeit, Archetypen | Jungian.it',
    homeDesc: 'C.G. Jungs Tiefenpsychologie praktisch: Schattenarbeit mit Übungen, die dunkle Nacht der Seele, Archetypen, Synchronizität und Individuation.',
    blogTitle: 'C.G. Jung Blog — Schattenarbeit, Dunkle Nacht der Seele, Archetypen',
    blogDesc: 'Zweimal täglich neue Artikel: Schattenarbeit Übungen und Fragen, dunkle Nacht der Seele Symptome und Phasen, Archetypen, Synchronizität, Jungs Bücher.',
    topicsLabel: 'Entdecken', topicsTitle: 'Was Menschen über C.G. Jung wissen wollen',
    topics: ['Schattenarbeit', 'Dunkle Nacht der Seele', 'Archetypen', 'Synchronizität', 'Kollektives Unbewusstes', 'Individuation', 'Anima & Animus', 'C.G. Jung Bücher', 'Jung & Spiritualität'],
  },
  fr: {
    homeTitle: 'Carl Jung & psychologie jungienne — travail de l’ombre | Jungian.it',
    homeDesc: 'La psychologie des profondeurs de Carl Jung : travail de l’ombre, nuit noire de l’âme, archétypes, synchronicité et individuation. Programme gratuit et séances.',
    blogTitle: 'Blog Carl Jung — travail de l’ombre, nuit noire de l’âme, archétypes',
    blogDesc: 'Deux nouveaux articles par jour : questions de travail de l’ombre, nuit noire de l’âme (symptômes, durée), archétypes de Jung, synchronicité, livres de Jung.',
    topicsLabel: 'Explorer', topicsTitle: 'Ce que l’on cherche sur Carl Jung',
    topics: ['Travail de l’ombre', 'Nuit noire de l’âme', 'Archétypes de Jung', 'Synchronicité', 'Inconscient collectif', 'Individuation', 'Anima et Animus', 'Livres de Carl Jung', 'Jung et spiritualité'],
  },
  pt: {
    homeTitle: 'Carl Jung e psicologia junguiana — sombra, arquétipos | Jungian.it',
    homeDesc: 'A psicologia profunda de Carl Jung na prática: trabalho com a sombra, noite escura da alma, arquétipos de Jung, sincronicidade e individuação.',
    blogTitle: 'Blog Carl Jung — sombra, noite escura da alma, arquétipos',
    blogDesc: 'Dois artigos novos por dia: trabalho com a sombra, noite escura da alma (sintomas e significado), arquétipos de Jung, sincronicidade e livros de Jung.',
    topicsLabel: 'Explorar', topicsTitle: 'O que as pessoas procuram sobre Carl Jung',
    topics: ['Trabalho com a sombra', 'Noite escura da alma', 'Arquétipos de Jung', 'Sincronicidade', 'Inconsciente coletivo', 'Individuação', 'Anima e Animus', 'Livros de Carl Jung', 'Jung e espiritualidade'],
  },
  es: {
    homeTitle: 'Carl Jung y psicología junguiana — sombra, arquetipos | Jungian.it',
    homeDesc: 'La psicología profunda de Carl Jung en la práctica: trabajo de sombras, noche oscura del alma, arquetipos de Jung, sincronicidad e individuación.',
    blogTitle: 'Blog Carl Jung — trabajo de sombras, noche oscura del alma',
    blogDesc: 'Dos artículos nuevos al día: preguntas de trabajo de sombras, noche oscura del alma (síntomas y significado), arquetipos de Jung, sincronicidad y libros.',
    topicsLabel: 'Explorar', topicsTitle: 'Lo que la gente busca sobre Carl Jung',
    topics: ['Trabajo de sombras', 'Noche oscura del alma', 'Arquetipos de Jung', 'Sincronicidad', 'Inconsciente colectivo', 'Individuación', 'Ánima y Ánimus', 'Libros de Carl Jung', 'Jung y espiritualidad'],
  },
};
