import { useLanguage } from "../../context/LanguageContext";
import { projects } from "../../data/projects";
import Button from "../common/Button";
import Tags from "../common/Tags";

export default function Projects() {
  const { t } = useLanguage();
  return (
    <section id="projects">
      <div className="wrap">
        <h2>{t("المشاريع", "Projects")}</h2>
        <div className="grid">
          {projects.map((p) => (
            <article className="card" key={p.name}>
              <h3 dir="ltr">{p.name}</h3>
              <p>{t(p.description)}</p>
              <Tags items={p.tags} />
              <Button href={p.url} icon={p.icon}>
                {t(p.action)}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
