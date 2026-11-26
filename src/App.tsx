import { Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';

import SiteLayout from '@/pages/site/SiteLayout';
import Home from '@/pages/site/Home';
import About from '@/pages/site/About';
import Services from '@/pages/site/Services';
import ServiceDetail from '@/pages/site/ServiceDetail';
import SitePartners from '@/pages/site/Partners';
import Leadership from '@/pages/site/Leadership';
import Contact from '@/pages/site/Contact';

import Login from '@/pages/admin/Login';
import PanelLayout from '@/pages/admin/PanelLayout';
import Dashboard from '@/pages/admin/Dashboard';
import Messages from '@/pages/admin/Messages';
import ContentEditor from '@/pages/admin/ContentEditor';
import AdminServices from '@/pages/admin/Services';
import Team from '@/pages/admin/Team';
import Partners from '@/pages/admin/Partners';
import Faqs from '@/pages/admin/Faqs';
import Account from '@/pages/admin/Account';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="partners" element={<SitePartners />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        <Route path="admin/login" element={<Login />} />
        <Route path="admin" element={<PanelLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="messages" element={<Messages />} />
          <Route path="content/:key" element={<ContentEditor />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="team" element={<Team />} />
          <Route path="partners" element={<Partners />} />
          <Route path="faqs" element={<Faqs />} />
          <Route path="account" element={<Account />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-center">
      <h1 className="text-5xl font-bold text-navy">404</h1>
      <p className="text-slate-500">This page could not be found.</p>
      <a href="/" className="btn btn-primary">Back to home</a>
    </div>
  );
}
