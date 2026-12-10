export const languages = {
  tr: 'Türkçe',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  pt: 'Português',
  es: 'Español',
} as const;

export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export const locales: Record<Lang, string> = {
  tr: 'tr-TR', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', pt: 'pt-PT', es: 'es-ES',
};

type Dict = {
  tagline: string;
  nav: { about: string; program: string; films: string; blog: string; work: string };
  hero: { kicker: string; title1: string; title2: string; lead: string; cta: string; cta2: string; scroll: string };
  about: { label: string; title: string; body: string; body2: string };
  marquee: string[];
  quotes: { text: string }[];
  program: { label: string; title: string; lead: string; modules: { name: string; text: string }[]; free: string; cta: string };
  films: { label: string; title: string; lead: string; items: { title: string; year: string; theme: string; text: string }[] };
  blog: { label: string; title: string; all: string; read: string; next: string; empty: string; back: string; min: string; days: string; hours: string; mins: string; secs: string; soon: string };
  work: { label: string; title: string; text: string; steps: { name: string; text: string }[]; cta: string };
  footer: { line: string };
};

const films = (t: [string, string][]) =>
  [
    { title: 'Fight Club', year: '1999' },
    { title: 'Interstellar', year: '2014' },
    { title: 'Black Swan', year: '2010' },
    { title: 'Spirited Away', year: '2001' },
    { title: 'The Matrix', year: '1999' },
  ].map((f, i) => ({ ...f, theme: t[i][0], text: t[i][1] }));

export const ui: Record<Lang, Dict> = {
  en: {
    tagline: 'Depth Psychology · Shadow Work · Pattern Recognition',
    nav: { about: 'About', program: 'Program', films: 'Films', blog: 'Blog', work: 'Work with me' },
    hero: { kicker: 'Jungian depth psychology', title1: 'Decode your patterns.', title2: 'Reclaim your power.', lead: 'The psyche speaks. Jungian.it translates analytical psychology into lived experience — patterns you can see, name and finally break.', cta: 'Begin the journey', cta2: 'Read the blog', scroll: 'Descend' },
    about: { label: 'About', title: 'The unconscious is not a mystery. It’s a map.', body: 'The shadow isn’t something to fear. It’s the part of you that has been waiting to be integrated.', body2: 'Through depth work, we don’t fix you. We complete you.' },
    marquee: ['Shadow', 'Persona', 'Anima', 'Animus', 'Self', 'Individuation', 'Archetypes', 'Dreams', 'Collective unconscious'],
    quotes: [
      { text: 'Until you make the unconscious conscious, it will direct your life and you will call it fate.' },
      { text: 'Who looks outside, dreams; who looks inside, awakes.' },
      { text: 'One does not become enlightened by imagining figures of light, but by making the darkness conscious.' },
      { text: 'The privilege of a lifetime is to become who you truly are.' },
    ],
    program: { label: 'Awakening Program', title: 'Free entry. Real depth.', lead: 'Five stages through the layers of the psyche — from rupture to wholeness.', modules: [
      { name: 'Dark Night of the Soul', text: 'The moment of rupture and the call to self-observation.' },
      { name: 'Separation & Shadow Work', text: 'Detect what hides in the unconscious and why it drives you.' },
      { name: 'The Shifting Stage', text: 'Identity dissolves and reforms; you meet the collective.' },
      { name: 'The Grounding Stage', text: 'Release inherited structures and find the self beneath the ego.' },
      { name: 'The Nurturing Stage', text: 'Live with full, conscious intention.' },
    ], free: 'Free forever · Certificate included', cta: 'Enroll free' },
    films: { label: 'Jungian Cinema', title: 'The films already knew. Jung just named it.', lead: 'Before theory — cinema. A doorway into the unconscious.', items: films([
      ['Shadow · Persona collapse', 'Tyler is the narrator’s shadow — the buried, vital self that erupts when the persona breaks.'],
      ['Self · Individuation', 'A descent into the collective unconscious; the tesseract as the transcendent function.'],
      ['Shadow possession', 'Perfection demands the shadow be denied — until it takes the stage.'],
      ['Persona · Name & identity', 'Losing your name is losing yourself; remembering it is individuation.'],
      ['Awakening · Persona', 'The red pill is the first step out of the persona’s dream.'],
    ]) },
    blog: { label: 'Journal', title: 'Latest writing', all: 'All posts', read: 'Read', next: 'Next post', empty: 'New writing is on its way.', back: 'Back to blog', min: 'min read', days: 'days', hours: 'hours', mins: 'min', secs: 'sec', soon: 'Publishing today' },
    work: { label: '1:1 Session', title: 'Shadow Mapping Intensive', text: 'A focused session to surface the unconscious patterns running your decisions, relationships and creative blocks.', steps: [
      { name: 'Pattern identification', text: 'Surface the repeating structures across your life.' },
      { name: 'Shadow archaeology', text: 'Name the disowned parts driving those patterns.' },
      { name: 'Integration protocol', text: 'Leave with a concrete map you can work with.' },
    ], cta: 'Book a session' },
    footer: { line: 'Depth Psychology Practice' },
  },
  tr: {
    tagline: 'Derinlik Psikolojisi · Gölge Çalışması · Örüntü Farkındalığı',
    nav: { about: 'Hakkında', program: 'Program', films: 'Filmler', blog: 'Blog', work: 'Birlikte çalışalım' },
    hero: { kicker: 'Jungiyen derinlik psikolojisi', title1: 'Örüntülerini çöz.', title2: 'Gücünü geri al.', lead: 'Psişe konuşur. Jungian.it analitik psikolojiyi yaşanan deneyime çevirir — görebileceğin, adlandırabileceğin ve sonunda kırabileceğin örüntüler.', cta: 'Yolculuğa başla', cta2: 'Blogu oku', scroll: 'Derine in' },
    about: { label: 'Hakkında', title: 'Bilinçdışı bir gizem değil. Bir harita.', body: 'Gölge korkulacak bir şey değil. Senin bütünleşmeyi bekleyen parçan.', body2: 'Derinlik çalışmasında seni düzeltmeyiz. Seni tamamlarız.' },
    marquee: ['Gölge', 'Persona', 'Anima', 'Animus', 'Kendilik', 'Bireyleşme', 'Arketipler', 'Rüyalar', 'Kolektif bilinçdışı'],
    quotes: [
      { text: 'Bilinçdışını bilinçli kılmadıkça, o hayatını yönetecek ve sen ona kader diyeceksin.' },
      { text: 'Dışarıya bakan rüya görür; içeriye bakan uyanır.' },
      { text: 'Kişi ışık figürleri hayal ederek aydınlanmaz, karanlığı bilinçli kılarak aydınlanır.' },
      { text: 'Hayatın ayrıcalığı, gerçekte kim olduğun hâline gelmektir.' },
    ],
    program: { label: 'Uyanış Programı', title: 'Ücretsiz giriş. Gerçek derinlik.', lead: 'Psişenin katmanlarında beş aşama — kırılmadan bütünlüğe.', modules: [
      { name: 'Ruhun Karanlık Gecesi', text: 'Kırılma anı ve kendini gözlemlemeye çağrı.' },
      { name: 'Ayrılma & Gölge Çalışması', text: 'Bilinçdışında saklananı ve seni neden yönettiğini fark et.' },
      { name: 'Dönüşüm Aşaması', text: 'Kimlik çözülür ve yeniden biçimlenir; kolektifle buluşursun.' },
      { name: 'Topraklanma Aşaması', text: 'Miras kalan yapıları bırak, egonun altındaki kendiliği bul.' },
      { name: 'Besleme Aşaması', text: 'Tam ve bilinçli bir niyetle yaşa.' },
    ], free: 'Sonsuza dek ücretsiz · Sertifika dahil', cta: 'Ücretsiz katıl' },
    films: { label: 'Jungiyen Sinema', title: 'Filmler zaten biliyordu. Jung sadece adını koydu.', lead: 'Teoriden önce sinema. Bilinçdışına açılan bir kapı.', items: films([
      ['Gölge · Personanın çöküşü', 'Tyler, anlatıcının gölgesi — persona kırıldığında patlayan gömülü, canlı benlik.'],
      ['Kendilik · Bireyleşme', 'Kolektif bilinçdışına iniş; tesseract aşkın işlev olarak.'],
      ['Gölge ele geçirmesi', 'Mükemmellik gölgenin inkârını ister — ta ki sahneyi o alana dek.'],
      ['Persona · İsim ve kimlik', 'Adını kaybetmek kendini kaybetmektir; hatırlamak bireyleşmedir.'],
      ['Uyanış · Persona', 'Kırmızı hap, personanın rüyasından çıkışın ilk adımı.'],
    ]) },
    blog: { label: 'Günlük', title: 'Son yazılar', all: 'Tüm yazılar', read: 'Oku', next: 'Sıradaki yazı', empty: 'Yeni yazılar yolda.', back: 'Bloga dön', min: 'dk okuma', days: 'gün', hours: 'saat', mins: 'dk', secs: 'sn', soon: 'Bugün yayında' },
    work: { label: 'Bire bir seans', title: 'Gölge Haritalama Yoğun Seansı', text: 'Kararlarını, ilişkilerini ve yaratıcı tıkanıklıklarını yöneten bilinçdışı örüntüleri yüzeye çıkaran odaklı bir seans.', steps: [
      { name: 'Örüntü tespiti', text: 'Hayatındaki tekrar eden yapıları görünür kıl.' },
      { name: 'Gölge arkeolojisi', text: 'Bu örüntüleri besleyen reddedilmiş parçaları adlandır.' },
      { name: 'Bütünleşme protokolü', text: 'Üzerinde çalışabileceğin somut bir haritayla ayrıl.' },
    ], cta: 'Seans planla' },
    footer: { line: 'Derinlik Psikolojisi Pratiği' },
  },
  de: {
    tagline: 'Tiefenpsychologie · Schattenarbeit · Mustererkennung',
    nav: { about: 'Über', program: 'Programm', films: 'Filme', blog: 'Blog', work: 'Zusammenarbeit' },
    hero: { kicker: 'Jungsche Tiefenpsychologie', title1: 'Entschlüssle deine Muster.', title2: 'Hol dir deine Kraft zurück.', lead: 'Die Psyche spricht. Jungian.it übersetzt analytische Psychologie in gelebte Erfahrung — Muster, die du sehen, benennen und endlich durchbrechen kannst.', cta: 'Die Reise beginnen', cta2: 'Zum Blog', scroll: 'Hinabsteigen' },
    about: { label: 'Über', title: 'Das Unbewusste ist kein Rätsel. Es ist eine Landkarte.', body: 'Der Schatten ist nichts, wovor man sich fürchten muss. Er ist der Teil von dir, der darauf wartet, integriert zu werden.', body2: 'In der Tiefenarbeit reparieren wir dich nicht. Wir vervollständigen dich.' },
    marquee: ['Schatten', 'Persona', 'Anima', 'Animus', 'Selbst', 'Individuation', 'Archetypen', 'Träume', 'Kollektives Unbewusstes'],
    quotes: [
      { text: 'Solange du das Unbewusste nicht bewusst machst, wird es dein Leben lenken und du wirst es Schicksal nennen.' },
      { text: 'Wer nach außen schaut, träumt; wer nach innen schaut, erwacht.' },
      { text: 'Man wird nicht erleuchtet, indem man sich Lichtgestalten vorstellt, sondern indem man die Dunkelheit bewusst macht.' },
      { text: 'Das Privileg eines Lebens ist es, der zu werden, der man wirklich ist.' },
    ],
    program: { label: 'Erweckungsprogramm', title: 'Freier Zugang. Echte Tiefe.', lead: 'Fünf Stufen durch die Schichten der Psyche — vom Bruch zur Ganzheit.', modules: [
      { name: 'Dunkle Nacht der Seele', text: 'Der Moment des Bruchs und der Ruf zur Selbstbeobachtung.' },
      { name: 'Trennung & Schattenarbeit', text: 'Erkenne, was sich im Unbewussten verbirgt und warum es dich steuert.' },
      { name: 'Die Wandlungsstufe', text: 'Identität löst sich auf und formt sich neu; du begegnest dem Kollektiven.' },
      { name: 'Die Erdungsstufe', text: 'Löse ererbte Strukturen und finde das Selbst unter dem Ego.' },
      { name: 'Die Nährende Stufe', text: 'Lebe mit voller, bewusster Absicht.' },
    ], free: 'Für immer kostenlos · Zertifikat inklusive', cta: 'Kostenlos anmelden' },
    films: { label: 'Jungsches Kino', title: 'Die Filme wussten es schon. Jung gab ihm nur einen Namen.', lead: 'Vor der Theorie — das Kino. Eine Tür ins Unbewusste.', items: films([
      ['Schatten · Zusammenbruch der Persona', 'Tyler ist der Schatten des Erzählers — das vergrabene, lebendige Selbst.'],
      ['Selbst · Individuation', 'Ein Abstieg ins kollektive Unbewusste; der Tesserakt als transzendente Funktion.'],
      ['Besessenheit durch den Schatten', 'Perfektion verlangt die Verleugnung des Schattens — bis er die Bühne übernimmt.'],
      ['Persona · Name und Identität', 'Den Namen zu verlieren heißt, sich selbst zu verlieren; ihn zu erinnern ist Individuation.'],
      ['Erwachen · Persona', 'Die rote Pille ist der erste Schritt aus dem Traum der Persona.'],
    ]) },
    blog: { label: 'Journal', title: 'Neueste Texte', all: 'Alle Beiträge', read: 'Lesen', next: 'Nächster Beitrag', empty: 'Neue Texte sind unterwegs.', back: 'Zurück zum Blog', min: 'Min. Lesezeit', days: 'Tage', hours: 'Std.', mins: 'Min.', secs: 'Sek.', soon: 'Erscheint heute' },
    work: { label: '1:1-Sitzung', title: 'Schatten-Mapping Intensiv', text: 'Eine fokussierte Sitzung, die die unbewussten Muster hinter deinen Entscheidungen, Beziehungen und kreativen Blockaden sichtbar macht.', steps: [
      { name: 'Mustererkennung', text: 'Wiederkehrende Strukturen in deinem Leben sichtbar machen.' },
      { name: 'Schattenarchäologie', text: 'Die verleugneten Anteile hinter diesen Mustern benennen.' },
      { name: 'Integrationsprotokoll', text: 'Mit einer konkreten Landkarte nach Hause gehen.' },
    ], cta: 'Sitzung buchen' },
    footer: { line: 'Praxis für Tiefenpsychologie' },
  },
  fr: {
    tagline: 'Psychologie des profondeurs · Travail de l’ombre · Reconnaissance des schémas',
    nav: { about: 'À propos', program: 'Programme', films: 'Films', blog: 'Blog', work: 'Travailler ensemble' },
    hero: { kicker: 'Psychologie des profondeurs jungienne', title1: 'Décode tes schémas.', title2: 'Reprends ton pouvoir.', lead: 'La psyché parle. Jungian.it traduit la psychologie analytique en expérience vécue — des schémas que tu peux voir, nommer et enfin briser.', cta: 'Commencer le voyage', cta2: 'Lire le blog', scroll: 'Descendre' },
    about: { label: 'À propos', title: 'L’inconscient n’est pas un mystère. C’est une carte.', body: 'L’ombre n’est pas à craindre. C’est la part de toi qui attend d’être intégrée.', body2: 'Dans le travail en profondeur, on ne te répare pas. On te complète.' },
    marquee: ['Ombre', 'Persona', 'Anima', 'Animus', 'Soi', 'Individuation', 'Archétypes', 'Rêves', 'Inconscient collectif'],
    quotes: [
      { text: 'Tant que l’inconscient ne sera pas rendu conscient, il dirigera ta vie et tu appelleras cela le destin.' },
      { text: 'Qui regarde à l’extérieur rêve ; qui regarde à l’intérieur s’éveille.' },
      { text: 'On ne devient pas illuminé en imaginant des figures de lumière, mais en rendant l’obscurité consciente.' },
      { text: 'Le privilège d’une vie est de devenir qui l’on est vraiment.' },
    ],
    program: { label: 'Programme d’éveil', title: 'Accès libre. Vraie profondeur.', lead: 'Cinq étapes à travers les couches de la psyché — de la rupture à la plénitude.', modules: [
      { name: 'La nuit obscure de l’âme', text: 'Le moment de rupture et l’appel à l’auto-observation.' },
      { name: 'Séparation & travail de l’ombre', text: 'Repère ce qui se cache dans l’inconscient et pourquoi cela te gouverne.' },
      { name: 'L’étape de la transformation', text: 'L’identité se dissout et se reforme ; tu rencontres le collectif.' },
      { name: 'L’étape de l’ancrage', text: 'Libère les structures héritées et trouve le Soi sous l’ego.' },
      { name: 'L’étape nourricière', text: 'Vis avec une intention pleine et consciente.' },
    ], free: 'Gratuit pour toujours · Certificat inclus', cta: 'S’inscrire gratuitement' },
    films: { label: 'Cinéma jungien', title: 'Les films le savaient déjà. Jung l’a seulement nommé.', lead: 'Avant la théorie — le cinéma. Une porte vers l’inconscient.', items: films([
      ['Ombre · Effondrement de la persona', 'Tyler est l’ombre du narrateur — le soi enfoui et vital qui surgit.'],
      ['Soi · Individuation', 'Une descente dans l’inconscient collectif ; le tesseract comme fonction transcendante.'],
      ['Possession par l’ombre', 'La perfection exige de nier l’ombre — jusqu’à ce qu’elle prenne la scène.'],
      ['Persona · Nom et identité', 'Perdre son nom, c’est se perdre ; s’en souvenir, c’est l’individuation.'],
      ['Éveil · Persona', 'La pilule rouge est le premier pas hors du rêve de la persona.'],
    ]) },
    blog: { label: 'Journal', title: 'Derniers écrits', all: 'Tous les articles', read: 'Lire', next: 'Prochain article', empty: 'De nouveaux écrits arrivent.', back: 'Retour au blog', min: 'min de lecture', days: 'jours', hours: 'heures', mins: 'min', secs: 'sec', soon: 'Publié aujourd’hui' },
    work: { label: 'Séance individuelle', title: 'Cartographie de l’ombre — Intensif', text: 'Une séance ciblée pour faire émerger les schémas inconscients qui guident tes décisions, tes relations et tes blocages créatifs.', steps: [
      { name: 'Identification des schémas', text: 'Faire apparaître les structures répétitives de ta vie.' },
      { name: 'Archéologie de l’ombre', text: 'Nommer les parts reniées qui alimentent ces schémas.' },
      { name: 'Protocole d’intégration', text: 'Repartir avec une carte concrète.' },
    ], cta: 'Réserver une séance' },
    footer: { line: 'Cabinet de psychologie des profondeurs' },
  },
  pt: {
    tagline: 'Psicologia Profunda · Trabalho com a Sombra · Reconhecimento de Padrões',
    nav: { about: 'Sobre', program: 'Programa', films: 'Filmes', blog: 'Blog', work: 'Trabalhe comigo' },
    hero: { kicker: 'Psicologia profunda junguiana', title1: 'Decifra os teus padrões.', title2: 'Recupera o teu poder.', lead: 'A psique fala. Jungian.it traduz a psicologia analítica em experiência vivida — padrões que podes ver, nomear e finalmente quebrar.', cta: 'Começar a jornada', cta2: 'Ler o blog', scroll: 'Descer' },
    about: { label: 'Sobre', title: 'O inconsciente não é um mistério. É um mapa.', body: 'A sombra não é algo a temer. É a parte de ti que espera ser integrada.', body2: 'No trabalho profundo não te consertamos. Completamos-te.' },
    marquee: ['Sombra', 'Persona', 'Anima', 'Animus', 'Si-mesmo', 'Individuação', 'Arquétipos', 'Sonhos', 'Inconsciente coletivo'],
    quotes: [
      { text: 'Até tornares consciente o inconsciente, ele dirigirá a tua vida e tu chamar-lhe-ás destino.' },
      { text: 'Quem olha para fora sonha; quem olha para dentro desperta.' },
      { text: 'Ninguém se ilumina imaginando figuras de luz, mas tornando consciente a escuridão.' },
      { text: 'O privilégio de uma vida é tornar-se quem realmente se é.' },
    ],
    program: { label: 'Programa de Despertar', title: 'Entrada gratuita. Profundidade real.', lead: 'Cinco etapas pelas camadas da psique — da rutura à totalidade.', modules: [
      { name: 'A Noite Escura da Alma', text: 'O momento de rutura e o chamado à auto-observação.' },
      { name: 'Separação & Trabalho com a Sombra', text: 'Deteta o que se esconde no inconsciente e porque te comanda.' },
      { name: 'A Etapa da Transformação', text: 'A identidade dissolve-se e reforma-se; encontras o coletivo.' },
      { name: 'A Etapa do Enraizamento', text: 'Liberta estruturas herdadas e encontra o si-mesmo sob o ego.' },
      { name: 'A Etapa da Nutrição', text: 'Vive com intenção plena e consciente.' },
    ], free: 'Gratuito para sempre · Certificado incluído', cta: 'Inscrever-me grátis' },
    films: { label: 'Cinema Junguiano', title: 'Os filmes já sabiam. Jung apenas lhe deu nome.', lead: 'Antes da teoria — o cinema. Uma porta para o inconsciente.', items: films([
      ['Sombra · Colapso da persona', 'Tyler é a sombra do narrador — o eu enterrado e vital que irrompe.'],
      ['Si-mesmo · Individuação', 'Uma descida ao inconsciente coletivo; o tesserato como função transcendente.'],
      ['Possessão pela sombra', 'A perfeição exige negar a sombra — até que ela tome o palco.'],
      ['Persona · Nome e identidade', 'Perder o nome é perder-se; lembrá-lo é individuação.'],
      ['Despertar · Persona', 'A pílula vermelha é o primeiro passo para fora do sonho da persona.'],
    ]) },
    blog: { label: 'Diário', title: 'Textos recentes', all: 'Todos os artigos', read: 'Ler', next: 'Próximo artigo', empty: 'Novos textos a caminho.', back: 'Voltar ao blog', min: 'min de leitura', days: 'dias', hours: 'horas', mins: 'min', secs: 'seg', soon: 'Publica hoje' },
    work: { label: 'Sessão individual', title: 'Mapeamento da Sombra — Intensivo', text: 'Uma sessão focada para trazer à superfície os padrões inconscientes que guiam as tuas decisões, relações e bloqueios criativos.', steps: [
      { name: 'Identificação de padrões', text: 'Revelar as estruturas que se repetem na tua vida.' },
      { name: 'Arqueologia da sombra', text: 'Nomear as partes rejeitadas que alimentam esses padrões.' },
      { name: 'Protocolo de integração', text: 'Sair com um mapa concreto para trabalhar.' },
    ], cta: 'Marcar sessão' },
    footer: { line: 'Prática de Psicologia Profunda' },
  },
  es: {
    tagline: 'Psicología Profunda · Trabajo con la Sombra · Reconocimiento de Patrones',
    nav: { about: 'Sobre mí', program: 'Programa', films: 'Películas', blog: 'Blog', work: 'Trabaja conmigo' },
    hero: { kicker: 'Psicología profunda junguiana', title1: 'Descifra tus patrones.', title2: 'Recupera tu poder.', lead: 'La psique habla. Jungian.it traduce la psicología analítica en experiencia vivida — patrones que puedes ver, nombrar y por fin romper.', cta: 'Comenzar el viaje', cta2: 'Leer el blog', scroll: 'Descender' },
    about: { label: 'Sobre mí', title: 'El inconsciente no es un misterio. Es un mapa.', body: 'La sombra no es algo que temer. Es la parte de ti que espera ser integrada.', body2: 'En el trabajo profundo no te arreglamos. Te completamos.' },
    marquee: ['Sombra', 'Persona', 'Ánima', 'Ánimus', 'Sí-mismo', 'Individuación', 'Arquetipos', 'Sueños', 'Inconsciente colectivo'],
    quotes: [
      { text: 'Hasta que no hagas consciente lo inconsciente, este dirigirá tu vida y lo llamarás destino.' },
      { text: 'Quien mira hacia fuera, sueña; quien mira hacia dentro, despierta.' },
      { text: 'Uno no se ilumina imaginando figuras de luz, sino haciendo consciente la oscuridad.' },
      { text: 'El privilegio de una vida es llegar a ser quien realmente eres.' },
    ],
    program: { label: 'Programa de Despertar', title: 'Entrada gratuita. Profundidad real.', lead: 'Cinco etapas a través de las capas de la psique — de la ruptura a la totalidad.', modules: [
      { name: 'La Noche Oscura del Alma', text: 'El momento de ruptura y la llamada a la auto-observación.' },
      { name: 'Separación & Trabajo con la Sombra', text: 'Detecta lo que se oculta en el inconsciente y por qué te gobierna.' },
      { name: 'La Etapa de Transformación', text: 'La identidad se disuelve y se reforma; te encuentras con lo colectivo.' },
      { name: 'La Etapa de Arraigo', text: 'Suelta las estructuras heredadas y encuentra el sí-mismo bajo el ego.' },
      { name: 'La Etapa Nutricia', text: 'Vive con intención plena y consciente.' },
    ], free: 'Gratis para siempre · Certificado incluido', cta: 'Inscribirme gratis' },
    films: { label: 'Cine Junguiano', title: 'Las películas ya lo sabían. Jung solo le puso nombre.', lead: 'Antes de la teoría — el cine. Una puerta al inconsciente.', items: films([
      ['Sombra · Colapso de la persona', 'Tyler es la sombra del narrador — el yo enterrado y vital que irrumpe.'],
      ['Sí-mismo · Individuación', 'Un descenso al inconsciente colectivo; el teseracto como función trascendente.'],
      ['Posesión por la sombra', 'La perfección exige negar la sombra — hasta que esta toma el escenario.'],
      ['Persona · Nombre e identidad', 'Perder tu nombre es perderte; recordarlo es individuación.'],
      ['Despertar · Persona', 'La píldora roja es el primer paso fuera del sueño de la persona.'],
    ]) },
    blog: { label: 'Diario', title: 'Últimos escritos', all: 'Todos los artículos', read: 'Leer', next: 'Próximo artículo', empty: 'Nuevos escritos en camino.', back: 'Volver al blog', min: 'min de lectura', days: 'días', hours: 'horas', mins: 'min', secs: 'seg', soon: 'Se publica hoy' },
    work: { label: 'Sesión individual', title: 'Mapeo de la Sombra — Intensivo', text: 'Una sesión enfocada para sacar a la luz los patrones inconscientes que dirigen tus decisiones, relaciones y bloqueos creativos.', steps: [
      { name: 'Identificación de patrones', text: 'Hacer visibles las estructuras que se repiten en tu vida.' },
      { name: 'Arqueología de la sombra', text: 'Nombrar las partes rechazadas que alimentan esos patrones.' },
      { name: 'Protocolo de integración', text: 'Salir con un mapa concreto para trabajar.' },
    ], cta: 'Reservar sesión' },
    footer: { line: 'Práctica de Psicología Profunda' },
  },
};
