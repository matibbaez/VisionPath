// Links de WhatsApp con mensaje precargado según la sección de origen.
// Así cada consulta llega con contexto sobre qué botón se apretó.
const PHONE = '5491153464411';

export type WhatsappSource = 'hero' | 'concepts' | 'footer' | 'contact' | 'links' | 'case';
type Lang = 'es' | 'en';

const messages: Record<Lang, Record<Exclude<WhatsappSource, 'case'>, string> & { case: (title: string) => string }> = {
  es: {
    hero: 'Hola, vi la web de VisionPath y quiero consultar por un proyecto.',
    concepts: 'Hola, vi los diseños de muestra y quiero ver más opciones para mi estudio.',
    footer: 'Hola, quiero contarles qué necesito resolver en mi estudio o empresa.',
    contact: 'Hola, les escribo desde la sección de contacto de la web.',
    links: 'Hola, llegué desde sus links y quiero consultar por un proyecto.',
    case: (title) => `Hola, vi el caso ${title} en la web y tengo una necesidad parecida.`,
  },
  en: {
    hero: 'Hi, I saw the VisionPath website and I would like to ask about a project.',
    concepts: 'Hi, I saw the sample designs and I would like to see more options for my firm.',
    footer: 'Hi, I would like to tell you what I need to solve in my firm or company.',
    contact: 'Hi, I am writing from the contact section of your website.',
    links: 'Hi, I came from your links page and I would like to ask about a project.',
    case: (title) => `Hi, I saw the ${title} case study on your website and I have a similar need.`,
  },
};

export function whatsappUrl(lang: Lang, source: WhatsappSource, detail = ''): string {
  const entry = messages[lang][source];
  const text = typeof entry === 'function' ? entry(detail) : entry;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
}
