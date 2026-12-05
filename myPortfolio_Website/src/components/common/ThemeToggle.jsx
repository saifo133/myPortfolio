import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import Icon from "./Icon";

const sun =
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>';
const moon = '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>';

export default function ThemeToggle() {
  const { t } = useLanguage();
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );
  const dark = theme === "dark";
  const label = dark
    ? t("الوضع الفاتح", "Light mode")
    : t("الوضع الداكن", "Dark mode");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      className="theme"
      onClick={toggle}
      title={label}
      aria-label={label}
    >
      <Icon markup={dark ? sun : moon} />
    </button>
  );
}
