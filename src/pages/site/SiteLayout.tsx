import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/chatbot/ChatWidget'; // [CHATBOT]
import CookieConsent from '@/components/CookieConsent';
import { useGets } from '@/lib/useData';

export default function SiteLayout() {
  const { pathname } = useLocation();
  const data = useGets<[any, any[]]>([['/content/settings', {}], ['/services', []]]);
  const settings = data?.[0] || {};
  const services = data?.[1] || [];

  // Replaces Next.js generateMetadata() from the root layout (default title + description from settings)
  useEffect(() => {
    if (!data) return;
    const name = settings.companyName || 'NetVerge Technologies';
    // only set the default title if a page hasn't already set its own
    if (document.title === 'NetVerge Technologies') document.title = `${name}${settings.tagline ? ' | ' + settings.tagline : ''}`;
    const desc = settings.footerText || 'Digital Transformation, Cybersecurity and Enterprise Application Services.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
  }, [data]);

  return (
    <>
      <Navbar settings={settings} />
      <main key={pathname} className="nv-site-main nv-page-fade"><Outlet /></main>
      <Footer settings={settings} services={services} />
      <ChatWidget /> {/* [CHATBOT] */}
      <CookieConsent />
    </>
  );
}
