import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { prefetch } from './lib/api';

if (!location.pathname.startsWith('/admin')) {
  prefetch([
    '/content/settings', '/services', '/content/home', '/team', '/partners',
    '/faqs?page=home', '/content/faq', '/content/partners', '/content/highlights',
    '/content/about', '/content/industries', '/content/services', '/content/engagement',
    '/content/leadership', '/content/contact', '/faqs?page=services', '/faqs?page=contact',
  ]);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
