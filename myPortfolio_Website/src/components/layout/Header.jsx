import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { navLinks } from "../../data/navigation";
import { profile } from "../../data/profile";
import Icon from "../common/Icon";
import ThemeToggle from "../common/ThemeToggle";

const globe =
  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>';

const bars = '<path d="M4 7h16M4 12h16M4 17h16"/>';

export default function Header() {
  const { t, lang, toggle } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap">
        <strong>{t(profile.name)}</strong>
        <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {t(l.label)}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            type="button"
            className="menu"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={t("القائمة", "Menu")}
          >
            <Icon markup={bars} />
          </button>
          <ThemeToggle />
          <button type="button" className="lang" onClick={toggle}>
            <Icon markup={globe} />
            <span>{lang === "ar" ? "English" : "العربية"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
