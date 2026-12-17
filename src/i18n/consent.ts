import type { Lang } from './ui';

type Consent = { title: string; text: string; accept: string; decline: string; settings: string };

export const consent: Record<Lang, Consent> = {
  tr: { title: 'Çerez tercihi', text: 'İzin verirsen siteyi nasıl kullandığını anlamak için Google Analytics çerezlerini kullanırız. Tercihini sayfanın altından istediğin zaman değiştirebilirsin.', accept: 'Kabul et', decline: 'Reddet', settings: 'Çerez ayarları' },
  en: { title: 'Cookie choice', text: 'With your permission, we use Google Analytics cookies to understand how the site is used. You can change your choice at any time at the bottom of the page.', accept: 'Accept', decline: 'Decline', settings: 'Cookie settings' },
  de: { title: 'Cookie-Auswahl', text: 'Mit deiner Erlaubnis verwenden wir Google-Analytics-Cookies, um zu verstehen, wie die Website genutzt wird. Du kannst deine Auswahl jederzeit unten auf der Seite ändern.', accept: 'Akzeptieren', decline: 'Ablehnen', settings: 'Cookie-Einstellungen' },
  fr: { title: 'Choix des cookies', text: 'Avec votre accord, nous utilisons des cookies Google Analytics pour comprendre comment le site est utilisé. Vous pouvez modifier votre choix à tout moment en bas de la page.', accept: 'Accepter', decline: 'Refuser', settings: 'Paramètres des cookies' },
  pt: { title: 'Escolha de cookies', text: 'Com a sua permissão, usamos cookies do Google Analytics para compreender como o site é utilizado. Pode alterar a sua escolha a qualquer momento no fundo da página.', accept: 'Aceitar', decline: 'Recusar', settings: 'Definições de cookies' },
  es: { title: 'Elección de cookies', text: 'Con tu permiso, usamos cookies de Google Analytics para entender cómo se usa el sitio. Puedes cambiar tu elección en cualquier momento al final de la página.', accept: 'Aceptar', decline: 'Rechazar', settings: 'Configuración de cookies' },
};
