import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { LoginModal, NoticeModal } from './components/Dialogs.jsx';
import Home from './pages/Home.jsx';
import ExperiencesPage from './pages/ExperiencesPage.jsx';
import ApplyPage from './pages/ApplyPage.jsx';
import NotFound from './pages/NotFound.jsx';

/** Scrolls to the #hash target after navigation, or to the top of a new page. */
function useScrollManager() {
  const { pathname, hash, key, state } = useLocation();

  useEffect(() => {
    if (state?.keepScroll) return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key, state]);
}

export default function App() {
  const { pathname } = useLocation();
  const [loginOpen, setLoginOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const openLogin = () => setLoginOpen(true);
  const isHome = pathname === '/';
  useScrollManager();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onLogin={openLogin} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home onLogin={openLogin} onNotice={setNotice} />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/apply" element={<ApplyPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer full={isHome} onLogin={openLogin} onNotice={setNotice} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <NoticeModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
}
