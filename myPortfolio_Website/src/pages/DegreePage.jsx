import { useLanguage } from "../context/LanguageContext";
import { education } from "../data/experience";
import Button from "../components/common/Button";

export default function DegreePage() {
  const { t } = useLanguage();
  return (
    <main className="wrap" style={{ paddingBlock: 40 }}>
      <Button href="#certs" icon="up">
        {t("العودة إلى الشهادات", "Back to certificates")}
      </Button>
      <h2 style={{ marginTop: 24 }}>{t(education.degree)}</h2>
      <p>{t(education.details)}</p>
      <p className="muted">
        {t(
          "ستُضاف نسخة الشهادة قريباً.",
          "The certificate copy will be added soon.",
        )}
      </p>
    </main>
  );
}
