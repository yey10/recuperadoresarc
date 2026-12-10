import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Hero } from '@/components/home/hero';
import { About } from '@/components/home/about';
import { Services } from '@/components/home/services';
import { RoutesAndRates } from '@/components/home/routes-and-rates';
import { Impact } from '@/components/home/impact';
import { Contact } from '@/components/home/contact';

export function meta({ location }: Route.MetaArgs) {
  return seo({ location }, {
    title: 'ARC | Recuperadores de Colombia en Montería',
    description: 'Conoce la labor de la Asociación de Recuperadores de Colombia: reciclaje de oficio, economía circular, rutas y gestión ambiental desde Montería para el país.',
    image: 'https://images.hostinger.com/2d953b93-2761-4c9c-b54a-7b9c2eb49df7.png',
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'ARC — Asociación de Recuperadores de Colombia', description: 'Reciclaje de oficio y economía circular desde Montería para Colombia.' },
      { '@context': 'https://schema.org', '@type': 'Organization', name: 'Asociación de Recuperadores de Colombia', alternateName: 'ARC', logo: 'https://horizons-cdn.hostinger.com/36f0d002-cbe2-4e07-a974-2fb934ed2aaa/976c6391f8b9ab8a7a0c74869acaa828.png', areaServed: 'Colombia', address: { '@type': 'PostalAddress', addressLocality: 'Montería', addressRegion: 'Córdoba', addressCountry: 'CO' } },
    ],
  });
}

export default function HomePage() {
  return <><SiteHeader /><main><Hero /><About /><Services /><RoutesAndRates /><Impact /><Contact /></main><SiteFooter /></>;
}
