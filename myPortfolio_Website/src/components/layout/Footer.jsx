import { useLanguage } from "../../context/LanguageContext";
import { navLinks } from "../../data/navigation";
import Icon from "../common/Icon";
import Button from "../common/Button";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <div className="wrap">
        <nav aria-label={t("روابط الصفحات", "Page links")}>
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {t(l.label)}
            </a>
          ))}
        </nav>
        <div className="copy">
          <Icon name="c" />
          <span>
            {t(
              "2026 سيف أبو مطر (Saif Abu Matar). جميع الحقوق محفوظة.",
              "2026 Saif Abu Matar. All rights reserved.",
            )}
          </span>
        </div>
        <Button
          href="#home"
          icon="up"
          variant="ghost"
          style={{ color: "#fff", borderColor: "#fff5" }}
        >
          {t("العودة للأعلى", "Back to top")}
        </Button>
      </div>
    </footer>
  );
}
