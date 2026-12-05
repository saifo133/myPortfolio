import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { stats } from "../../data/stats";

function Counter({ target }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start;
        const step = (time) => {
          start ??= time;
          const p = Math.min((time - start) / 1600, 1);
          setValue(Math.round(target * (1 - (1 - p) ** 3)));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return <span ref={ref}>{value.toLocaleString("en")}</span>;
}

export default function Stats() {
  const { t } = useLanguage();
  return (
    <section id="numbers">
      <div className="wrap stats">
        {stats.map((s) => (
          <div className="stat" key={s.value}>
            <b dir="ltr">
              <Counter target={s.value} />
              {s.suffix}
            </b>
            <p>{t(s.label)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
