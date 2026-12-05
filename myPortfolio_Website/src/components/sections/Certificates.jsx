import { useLanguage } from "../../context/LanguageContext";
import { certificates } from "../../data/certificates";
import Button from "../common/Button";
import Icon from "../common/Icon";

export default function Certificates() {
  const { t } = useLanguage();
  return (
    <section id="certs">
      <div className="wrap">
        <h2>{t("الشهادات", "Certificates")}</h2>
        <div className="grid certs">
          {certificates.map((c) => (
            <article className="card" key={c.title}>
              <Icon name={c.icon} />
              <h3 dir="ltr">{c.title}</h3>
              <p>
                {t(c.issuer)}
                <br />
                <span className="muted">{t(c.date)}</span>
              </p>
              <Button href={c.url} icon="link" variant="ghost">
                {t("عرض الشهادة", "View certificate")}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
