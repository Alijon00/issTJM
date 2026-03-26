import "./nav.css";
import logo from "../../shared/assets/Iss.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";

type LanguageCode = 'en' | 'ru' | 'tg';

interface Language {
  code: LanguageCode;
  label: string;
  flagUrl: string;
}

export const Navbar = () => {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const languages: Language[] = [
    { code: "en", label: "EN", flagUrl: "https://flagcdn.com/w20/us.png" },
    { code: "ru", label: "RU", flagUrl: "https://flagcdn.com/w20/ru.png" },
    { code: "tg", label: "TJ", flagUrl: "https://flagcdn.com/w20/tj.png" },
  ];

  const changeLang = (code: LanguageCode): void => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  const currentLang = languages.find((l) => l.code === i18n.language) || languages[0];

  return (
    <nav className="navContain">
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>

      <ul className="navMenu">
        <li className="navItem"><Link className="navLink" to="/">{t('Home')}</Link></li>
        <li className="navItem"><Link className="navLink" to="/about">{t('About')}</Link></li>
        <li className="navItem"><Link className="navLink" to="/gallery">{t('Gallery')}</Link></li>
        <li className="navItem"><Link className="navLink" to="/planetarium">{t('Planetarium')}</Link></li>
        
        {/* НОВАЯ КНОПКА: Переход в систему отбора */}
        <li className="navItem">
          <Link className="navLink pamir-link" to="/recruit">
            {t('Mission') || "Mission"}
          </Link>
        </li>
      </ul>

      <div className="langButtonContainer" style={{ position: 'relative' }}>
        <button 
          className="langButton" 
          onClick={() => setIsOpen(!isOpen)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <img src={currentLang.flagUrl} width="20" alt="flag" style={{ borderRadius: '2px' }} />
          <span>{currentLang.label}</span>
          <span>{isOpen ? "▲" : "▼"}</span>
        </button>

        {isOpen && (
          <div className="langDropdown">
            {languages.map((lang) => (
              <button 
                key={lang.code}
                className="langOptionBtn" 
                onClick={() => changeLang(lang.code)}
              >
                <img src={lang.flagUrl} width="20" alt={lang.label} style={{ borderRadius: '2px' }} />
                <span>{lang.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};