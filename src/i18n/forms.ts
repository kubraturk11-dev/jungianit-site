import type { Lang } from './ui';

type F = {
  name: string; email: string; send: string; required: string;
  book: { title: string; lead: string; time: string; timeHint: string; format: string; online: string; inPerson: string; message: string; messageHint: string; points: string[] };
  enroll: { title: string; lead: string; why: string; whyHint: string; points: string[] };
  thanks: { title: string; text: string; home: string; blog: string };
  consent: string;
};

export const forms: Record<Lang, F> = {
  en: {
    name: 'Your name', email: 'Email', send: 'Send', required: 'required',
    book: { title: 'Book a Shadow Mapping session', lead: 'Tell me a little about yourself and when suits you. I will reply within 48 hours to confirm a time.', time: 'Preferred days / times', timeHint: 'e.g. weekday evenings, CET', format: 'Format', online: 'Online (video)', inPerson: 'In person', message: 'What brings you here?', messageHint: 'A pattern, a dream, a question…', points: ['One focused 90-minute session', 'A personal pattern map afterwards', 'Online, in your language'] },
    enroll: { title: 'Join the Awakening Program', lead: 'Five free modules, delivered to your inbox. No upsells, ever.', why: 'What do you hope to find? (optional)', whyHint: 'One sentence is enough', points: ['5 modules · self-paced', 'Certificate on completion', 'Free forever'] },
    thanks: { title: 'Thank you.', text: 'Your message has arrived. I will be in touch soon.', home: 'Back to home', blog: 'Read the blog' },
    consent: 'I agree that Jungian.it may contact me by email about this request.',
  },
  tr: {
    name: 'Adın', email: 'E-posta', send: 'Gönder', required: 'zorunlu',
    book: { title: 'Gölge Haritalama seansı planla', lead: 'Kendinden biraz bahset ve sana uygun zamanı yaz. 48 saat içinde dönüş yapıp saati netleştireceğim.', time: 'Tercih ettiğin gün / saatler', timeHint: 'ör. hafta içi akşamları', format: 'Biçim', online: 'Online (görüntülü)', inPerson: 'Yüz yüze', message: 'Seni buraya ne getirdi?', messageHint: 'Bir örüntü, bir rüya, bir soru…', points: ['90 dakikalık odaklı bir seans', 'Sonrasında kişisel örüntü haritası', 'Online, kendi dilinde'] },
    enroll: { title: 'Uyanış Programı’na katıl', lead: 'Beş ücretsiz modül, e-posta kutuna gelir. Hiçbir zaman ek satış yok.', why: 'Ne bulmayı umuyorsun? (isteğe bağlı)', whyHint: 'Tek cümle yeterli', points: ['5 modül · kendi hızında', 'Bitirince sertifika', 'Sonsuza dek ücretsiz'] },
    thanks: { title: 'Teşekkürler.', text: 'Mesajın ulaştı. En kısa sürede dönüş yapacağım.', home: 'Ana sayfaya dön', blog: 'Blogu oku' },
    consent: 'Bu talep hakkında Jungian.it’in bana e-postayla ulaşmasını kabul ediyorum.',
  },
  de: {
    name: 'Dein Name', email: 'E-Mail', send: 'Senden', required: 'Pflichtfeld',
    book: { title: 'Schatten-Mapping-Sitzung buchen', lead: 'Erzähl mir kurz von dir und wann es dir passt. Ich melde mich innerhalb von 48 Stunden mit einem Termin.', time: 'Bevorzugte Tage / Zeiten', timeHint: 'z. B. werktags abends', format: 'Format', online: 'Online (Video)', inPerson: 'Persönlich', message: 'Was führt dich hierher?', messageHint: 'Ein Muster, ein Traum, eine Frage…', points: ['Eine fokussierte 90-minütige Sitzung', 'Danach eine persönliche Musterkarte', 'Online, in deiner Sprache'] },
    enroll: { title: 'Am Erweckungsprogramm teilnehmen', lead: 'Fünf kostenlose Module direkt in dein Postfach. Niemals Upsells.', why: 'Was hoffst du zu finden? (optional)', whyHint: 'Ein Satz genügt', points: ['5 Module · im eigenen Tempo', 'Zertifikat zum Abschluss', 'Für immer kostenlos'] },
    thanks: { title: 'Danke.', text: 'Deine Nachricht ist angekommen. Ich melde mich bald.', home: 'Zur Startseite', blog: 'Zum Blog' },
    consent: 'Ich bin einverstanden, dass Jungian.it mich zu dieser Anfrage per E-Mail kontaktiert.',
  },
  fr: {
    name: 'Ton nom', email: 'E-mail', send: 'Envoyer', required: 'obligatoire',
    book: { title: 'Réserver une séance de cartographie de l’ombre', lead: 'Parle-moi un peu de toi et de tes disponibilités. Je réponds sous 48 heures pour fixer un horaire.', time: 'Jours / horaires préférés', timeHint: 'ex. soirs de semaine', format: 'Format', online: 'En ligne (vidéo)', inPerson: 'En présentiel', message: 'Qu’est-ce qui t’amène ?', messageHint: 'Un schéma, un rêve, une question…', points: ['Une séance ciblée de 90 minutes', 'Une carte personnelle de tes schémas', 'En ligne, dans ta langue'] },
    enroll: { title: 'Rejoindre le programme d’éveil', lead: 'Cinq modules gratuits, envoyés dans ta boîte mail. Jamais de vente forcée.', why: 'Qu’espères-tu trouver ? (facultatif)', whyHint: 'Une phrase suffit', points: ['5 modules · à ton rythme', 'Certificat à la fin', 'Gratuit pour toujours'] },
    thanks: { title: 'Merci.', text: 'Ton message est bien arrivé. Je reviens vers toi bientôt.', home: 'Retour à l’accueil', blog: 'Lire le blog' },
    consent: 'J’accepte que Jungian.it me contacte par e-mail au sujet de cette demande.',
  },
  pt: {
    name: 'O teu nome', email: 'E-mail', send: 'Enviar', required: 'obrigatório',
    book: { title: 'Marcar uma sessão de Mapeamento da Sombra', lead: 'Conta-me um pouco sobre ti e quando te dá jeito. Respondo em 48 horas para confirmar o horário.', time: 'Dias / horários preferidos', timeHint: 'ex. noites de semana', format: 'Formato', online: 'Online (vídeo)', inPerson: 'Presencial', message: 'O que te traz aqui?', messageHint: 'Um padrão, um sonho, uma pergunta…', points: ['Uma sessão focada de 90 minutos', 'Um mapa pessoal de padrões', 'Online, na tua língua'] },
    enroll: { title: 'Entrar no Programa de Despertar', lead: 'Cinco módulos gratuitos, enviados para o teu e-mail. Nunca vendas extra.', why: 'O que esperas encontrar? (opcional)', whyHint: 'Uma frase chega', points: ['5 módulos · ao teu ritmo', 'Certificado no final', 'Gratuito para sempre'] },
    thanks: { title: 'Obrigado.', text: 'A tua mensagem chegou. Entrarei em contacto em breve.', home: 'Voltar ao início', blog: 'Ler o blog' },
    consent: 'Aceito que a Jungian.it me contacte por e-mail sobre este pedido.',
  },
  es: {
    name: 'Tu nombre', email: 'Correo', send: 'Enviar', required: 'obligatorio',
    book: { title: 'Reservar una sesión de Mapeo de la Sombra', lead: 'Cuéntame un poco sobre ti y cuándo te viene bien. Te respondo en 48 horas para confirmar la hora.', time: 'Días / horarios preferidos', timeHint: 'p. ej. tardes entre semana', format: 'Formato', online: 'Online (vídeo)', inPerson: 'Presencial', message: '¿Qué te trae aquí?', messageHint: 'Un patrón, un sueño, una pregunta…', points: ['Una sesión enfocada de 90 minutos', 'Un mapa personal de patrones', 'Online, en tu idioma'] },
    enroll: { title: 'Unirme al Programa de Despertar', lead: 'Cinco módulos gratuitos en tu correo. Nunca ventas adicionales.', why: '¿Qué esperas encontrar? (opcional)', whyHint: 'Basta una frase', points: ['5 módulos · a tu ritmo', 'Certificado al terminar', 'Gratis para siempre'] },
    thanks: { title: 'Gracias.', text: 'Tu mensaje ha llegado. Me pondré en contacto pronto.', home: 'Volver al inicio', blog: 'Leer el blog' },
    consent: 'Acepto que Jungian.it me contacte por correo sobre esta solicitud.',
  },
};
