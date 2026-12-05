import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { profile } from "../../data/profile";
import Button from "../common/Button";
import Icon from "../common/Icon";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState("");

  const copy = () =>
    navigator.clipboard
      .writeText(profile.email)
      .then(() => setCopied(t("تم النسخ", "Copied")))
      .catch(() => setCopied(profile.email));

  const send = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const subject = t("رسالة من ", "Message from ") + form.get("name");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(form.get("message"))}`;
  };

  return (
    <section id="contact" className="dark">
      <div className="wrap contact">
        <div className="ways">
          <h2 style={{ margin: 0 }}>
            {t("لنعمل معاً", "Let’s work together")}
          </h2>
          <p className="muted">
            {t(
              "أبحث عن فرصة ضمن فريق تطوير متنامٍ. راسلني بالطريقة التي تناسبك.",
              "I’m looking to join a growing development team. Reach me whichever way suits you.",
            )}
          </p>
          <Button href={`mailto:${profile.email}`} icon="mail" variant="ghost">
            {t("راسلني عبر البريد", "Email me")}
          </Button>
          <Button
            href={`tel:${profile.phone.replaceAll(" ", "")}`}
            icon="phone"
            variant="ghost"
          >
            {t("اتصل بي", "Call me")}
          </Button>
          <Button icon="copy" variant="ghost" onClick={copy}>
            {copied || t("نسخ البريد الإلكتروني", "Copy email address")}
          </Button>
          <Button href={profile.linkedin} icon="in" variant="ghost">
            LinkedIn
          </Button>
          <Button href={profile.github} icon="git" variant="ghost">
            GitHub
          </Button>
        </div>
        <form onSubmit={send}>
          <label>
            {t("الاسم", "Name")}
            <input name="name" required />
          </label>
          <label>
            {t("الرسالة", "Message")}
            <textarea name="message" rows="6" required />
          </label>
          <button className="btn">
            <Icon name="send" />
            <span>{t("إرسال الرسالة", "Send message")}</span>
          </button>
          <small className="muted">
            {t(
              "يفتح الزر تطبيق البريد لديك والرسالة جاهزة للإرسال.",
              "The button opens your email app with the message ready to send.",
            )}
          </small>
        </form>
      </div>
    </section>
  );
}
