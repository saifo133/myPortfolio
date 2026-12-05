import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { profile } from "../../data/profile";
import Button from "../common/Button";
import Icon from "../common/Icon";

export default function Hero() {
  const { t } = useLanguage();
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      video.current.play().catch(() => {});
  }, []);

  const toggleVideo = () =>
    video.current.paused ? video.current.play() : video.current.pause();

  return (
    <div
      className="hero"
      id="home"
      style={{
        backgroundImage: "url(./images/poster.jpg)",
        backgroundSize: "cover",
      }}
    >
      <video
        ref={video}
        src="./videos/code.mp4"
        poster="./images/poster.jpg"
        muted
        loop
        playsInline
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="shade" />
      <div className="wrap">
        <div>
          <h1>{t(profile.name)}</h1>
          <p className="role">{t(profile.role)}</p>
          <p className="about">{t(profile.about)}</p>
          <ul className="info">
            <li>
              <Icon name="pin" />
              {t(profile.location)}
            </li>
            <li>
              <Icon name="mail" />
              <span dir="ltr">{profile.email}</span>
            </li>
            <li>
              <Icon name="phone" />
              <span dir="ltr">{profile.phone}</span>
            </li>
          </ul>
          <div className="actions">
            <Button href="#contact" icon="send">
              {t("تواصل معي", "Get in touch")}
            </Button>
            <Button href={profile.github} icon="git" variant="ghost">
              GitHub
            </Button>
            <Button href={profile.linkedin} icon="in" variant="ghost">
              LinkedIn
            </Button>
          </div>
        </div>
        <div className="photo">
          <img src="./images/photo.jpg" alt={t(profile.name)} />
        </div>
      </div>
      <button className="vbtn" type="button" onClick={toggleVideo}>
        {playing
          ? t("إيقاف الفيديو", "Pause video")
          : t("تشغيل الفيديو", "Play video")}
      </button>
    </div>
  );
}
