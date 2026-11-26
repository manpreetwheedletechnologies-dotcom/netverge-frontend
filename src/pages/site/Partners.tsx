import { img } from '@/lib/api';
import { useGets, usePageTitle } from '@/lib/useData';
import PageLoader from '@/components/PageLoader';
import { PageHero } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { LightSection } from '@/components/sections';

type Partner = { _id?: string; name: string; logo?: string; url?: string; isActive?: boolean };

// Logos shipped in /public/partners — used when the API has no partners (or a partner has no logo uploaded)
const LOCAL_LOGOS: Partner[] = [
  { name: 'Microsoft', logo: '/partners/microsoft.png' },
  { name: 'Cisco', logo: '/partners/cisco.png' },
  { name: 'Dell', logo: '/partners/dell.png' },
  { name: 'Fortinet', logo: '/partners/fortinet.png' },
  { name: 'Palo Alto Networks', logo: '/partners/palo-alto-networks.png' },
  { name: 'Kaspersky', logo: '/partners/kaspersky.png' },
  { name: 'Veeam', logo: '/partners/veeam.png' },
  { name: 'ManageEngine', logo: '/partners/manageengine.png' },
  { name: 'Extreme Networks', logo: '/partners/extreme-networks.png' },
  { name: 'Logitech', logo: '/partners/logitech.png' },
  { name: 'Adobe', logo: '/partners/adobe.png' },
  { name: 'Seceon', logo: '/partners/seceon.png' },
  { name: 'Digisol', logo: '/partners/digisol.png' },
  { name: 'iTorizin', logo: '/partners/itorizin.png' },
  { name: 'Santa Fe Research', logo: '/partners/santa-fe-research.png' },
  { name: 'Telekonnectors', logo: '/partners/telekonnectors.png' },
  { name: 'Videolytical', logo: '/partners/videolytical.png' },
  { name: 'VIH Metaverse', logo: '/partners/vih-metaverse.png' },
];

const norm = (v?: string) => String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '');

function logoFor(p: Partner): string | undefined {
  if (p.logo) return img(p.logo);
  const n = norm(p.name);
  if (!n) return undefined;
  return LOCAL_LOGOS.find((l) => norm(l.name) === n || n.includes(norm(l.name)))?.logo;
}

export default function Partners() {
  usePageTitle('Our Partners | NetVerge Technologies');
  const data = useGets<any[]>([['/partners', []]]);
  const fromApi: Partner[] = (Array.isArray(data?.[0]) ? data![0] : []).filter(
    (p: Partner) => p && p.name && p.isActive !== false,
  );
  const list = fromApi.length > 0 ? fromApi : LOCAL_LOGOS;

  return (
    <>
      <PageHero
        bgImage="/images/services_banner.jpg"
        eyebrow="OUR PARTNERS"
        title="Our Partners"
        crumb="Partners"
      />

      {!data ? <PageLoader /> : (
      <LightSection glow="left">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {list.map((p, idx) => {
            const logo = logoFor(p);
            const card = (
              <div className="flex h-28 items-center justify-center rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/40 hover:shadow-xl hover:shadow-slate-900/5 sm:h-32">
                {logo ? (
                  <img
                    src={logo}
                    alt={p.name}
                    loading="lazy"
                    className="max-h-14 max-w-full object-contain sm:max-h-16"
                  />
                ) : (
                  <span className="text-center text-sm font-bold tracking-wide text-slate-700">{p.name}</span>
                )}
              </div>
            );
            return (
              <Reveal key={p._id || `${p.name}-${idx}`} delay={(idx % 4) * 80}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noreferrer" aria-label={p.name} className="block">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>
      </LightSection>
      )}
    </>
  );
}
