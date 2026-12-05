import { useLanguage } from "../../context/LanguageContext";
import { skills } from "../../data/skills";
import Tags from "../common/Tags";

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="dark">
      <div className="wrap">
        <h2>{t("المهارات", "Skills")}</h2>
        <div className="grid">
          {skills.map((s, i) => (
            <article className="skill" key={i}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: s.icon }}
              />
              <h3>{t(s.title)}</h3>
              <Tags items={s.items} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
