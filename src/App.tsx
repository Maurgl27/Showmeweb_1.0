import { useEffect, useState } from 'react';
import { CONTENT, type Language } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SolutionsAndServices } from './components/SolutionsAndServices';
import { PortfolioSection } from './components/PortfolioSection';
import { TeamAndBlog } from './components/TeamAndBlog';
import { ResourcesAndContact } from './components/ResourcesAndContact';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  const saved = window.localStorage.getItem('smw-lang');
  if (saved === 'en' || saved === 'es') return saved;
  return 'es';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const t = CONTENT[lang];

  useEffect(() => {
    window.localStorage.setItem('smw-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#062122] text-[#F4E0D9]">
      <Navbar lang={lang} onToggleLang={setLang} t={t.nav} />
      <main>
        <Hero t={t.hero} />
        <SolutionsAndServices
          solutions={t.solutions}
          services={t.services}
          valueProps={t.valueProps}
        />
        <PortfolioSection t={t.portfolio} />
        <TeamAndBlog team={t.team} blog={t.blog} />
        <ResourcesAndContact
          resources={t.resources}
          contact={t.contact}
          footer={t.footer}
          nav={t.nav}
        />
      </main>
    </div>
  );
}
