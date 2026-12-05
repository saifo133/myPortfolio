import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { jobs, education } from "../../data/experience";
import Icon from "../common/Icon";
import Tags from "../common/Tags";

export default function Experience() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const job = jobs[active];
  return (
    <section id="experience">
      <div className="wrap">
        <h2>{t("الخبرات العملية", "Work experience")}</h2>
        <div className="exp">
          <div role="tablist">
            {jobs.map((j, i) => (
              <button
                type="button"
                role="tab"
                key={i}
                aria-selected={i === active}
                onClick={() => setActive(i)}
              >
                <Icon name="work" />
                <span>
                  <b>{t(j.company)}</b>
                  <small>{t(j.period)}</small>
                </span>
              </button>
            ))}
          </div>
          <article role="tabpanel" className="panel on">
            <h3>{t(job.title)}</h3>
            <p className="muted">{t(job.meta)}</p>
            <dl>
              {job.points.map((p, i) => (
                <div key={i}>
                  <dt>{t(p.title)}</dt>
                  <dd>{t(p.text)}</dd>
                </div>
              ))}
            </dl>
            <Tags items={job.tags} />
          </article>
        </div>
        <div className="edu">
          <h3>{t(education.degree)}</h3>
          <p className="muted">{t(education.details)}</p>
        </div>
      </div>
    </section>
  );
}
