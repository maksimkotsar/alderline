import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { assetUrl } from "./assetUrl.js";
import { ImplantProblems } from "./ImplantProblems.jsx";
import { DailyLife } from "./DailyLife.jsx";
import { ImplantTreatment } from "./ImplantTreatment.jsx";
import { PatientStories } from "./PatientStories.jsx";
import { ConsultationPlan } from "./ConsultationPlan.jsx";
import { ImplantPricing } from "./ImplantPricing.jsx";
import { ImplantFaq } from "./ImplantFaq.jsx";
import { ConsultationBooking } from "./ConsultationBooking.jsx";
import { SiteFooter } from "./SiteFooter.jsx";
import { clinicName, siteLinks } from "./clinic.js";
import { localize } from "./locale.js";
import { useScrollReveal } from "./useScrollReveal.js";
import { useSiteIntro } from "./useSiteIntro.js";

const features = [
  { image: "implants", title: localize(<>4–6 implants<br />per arch</>, "4–6 имплантов на челюсть"), description: localize("A secure foundation for your new teeth", "Надёжная опора для новых зубов") },
  { image: "same-day-teeth", title: localize("Same-day teeth", "Зубы в день операции"), description: localize("Temporary fixed teeth for eligible patients", "Временный несъёмный протез по показаниям") },
  { image: "dental-arches", title: localize(<>One or both<br />arches</>, "Одна или обе челюсти"), description: localize("Treatment tailored to your needs", "Лечение с учётом вашей ситуации") },
  { image: "no-adhesive", title: localize(<>No denture<br />adhesive</>, "Без клея для протезов"), description: localize("Fixed, implant-supported restorations", "Несъёмные конструкции с опорой на импланты") },
];

const benefits = [
  { icon: "tooth", label: localize(<>Fixed,<br />non-removable teeth</>, "Несъёмные зубы") },
  { icon: "treatment-plan", label: localize(<>Personalized<br />treatment planning</>, "Ваш план лечения") },
  { icon: "calendar", label: localize(<>Same-day temporary<br />teeth for eligible patients</>, "Временные зубы в день операции по показаниям") },
];

function SiteHeader({ onConsultation }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigationId = useId();
  const headerRef = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [menuOpen]);

  function openFromNavigation() {
    if (menuOpen) menuButton.current.focus();
    setMenuOpen(false);
    onConsultation();
  }

  return (
    <header className="site-header" ref={headerRef} onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current.focus();
      }
    }}>
      <a className="wordmark" href="#home">{clinicName}</a>
      <button
        className="menu-toggle"
        ref={menuButton}
        type="button"
        aria-expanded={menuOpen}
        aria-controls={navigationId}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? localize("Close", "Закрыть") : localize("Menu", "Меню")}
      </button>
      <nav className="site-nav" id={navigationId} aria-label={localize("Main navigation", "Главное меню")} data-open={menuOpen}>
        {siteLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <button type="button" className="pill header-cta" onClick={openFromNavigation}>{localize("Book A Consultation", "Записаться на консультацию")}</button>
      </nav>
    </header>
  );
}

function ImplantHero({ onConsultation }) {
  return (
    <section className="implant-hero" aria-labelledby="hero-title">
      <div className="hero-watermark" aria-hidden="true">ALL-ON-4</div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">{localize("Full-Arch Dental Implants · All-on-4", "Восстановление зубов на имплантах · All-on-4")}</p>
          <h1 id="hero-title" className="hero-title">
            <span>{localize("Fixed Teeth.", "Несъёмные зубы.")}</span>
            <span>{localize("Clear Costs.", "Понятная цена.")}</span>
            <em>{localize("No Guessing", "Все этапы")}</em>
            <span>{localize("About the Process.", "лечения заранее.")}</span>
          </h1>
          <p className="hero-description">
            {localize("Replace failing or missing teeth with a secure, implant-supported smile. Understand your treatment options, timeline and expected cost before you decide.", "Восстановите утраченные или сильно разрушенные зубы с помощью несъёмного протеза на имплантах. Узнайте о вариантах лечения, сроках и примерной стоимости, прежде чем принять решение.")}
          </p>
          <button type="button" className="pill hero-cta" onClick={onConsultation}>
            {localize("Schedule My Consultation", "Записаться на консультацию")}
            <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
          </button>
          <p className="hero-note">{localize("Understand your options before committing to treatment.", "Сначала узнайте, какие варианты вам подходят.")}</p>
        </div>
        <div className="hero-portrait">
          <img src={assetUrl("hero-portrait.webp")} alt={localize("A smiling man", "Улыбающийся мужчина")} width="714" height="741" fetchPriority="high" />
        </div>
        <ul className="implant-features" id="services" aria-label={localize("Full-arch implant options", "Варианты восстановления зубов на имплантах")}>
          {features.map(({ image, title, description }) => (
            <li className="implant-feature" key={image}>
              <img className={`feature-image feature-image--${image}`} src={assetUrl(`${image}.webp`)} alt="" />
              <h2>{title}</h2>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
      <ul className="hero-benefits" aria-label={localize("Treatment benefits", "Преимущества лечения")}>
        {benefits.map(({ icon, label }) => (
          <li key={icon}>
            <img src={assetUrl(`${icon}.png`)} alt="" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ConsultationDialog({ dialogRef }) {
  const titleId = useId();
  const formRef = useRef(null);

  return (
    <dialog
      className="consultation-dialog"
      aria-labelledby={titleId}
      ref={dialogRef}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
      onClose={() => formRef.current.reset()}
    >
      <button type="button" className="dialog-close" onClick={() => dialogRef.current.close()}>{localize("Close", "Закрыть")}</button>
      <h2 id={titleId}>{localize("Schedule a consultation", "Запись на консультацию")}</h2>
      <p>{localize("Online booking is currently unavailable.", "Онлайн-запись временно недоступна.")}</p>
      <form className="consultation-form" ref={formRef} onSubmit={(event) => event.preventDefault()}>
        <label>{localize("Full name", "Имя и фамилия")}<input name="name" autoComplete="name" required /></label>
        <label>{localize("Email address", "Электронная почта")}<input name="email" type="email" autoComplete="email" required /></label>
        <button className="pill" type="submit">{localize("Review request", "Проверить заявку")}</button>
      </form>
    </dialog>
  );
}

export function App() {
  const pageRef = useRef(null);
  const dialogRef = useRef(null);
  const { phase: introPhase, finishLogo, dismissIntro } = useSiteIntro(pageRef);
  const openConsultation = () => dialogRef.current.showModal();

  useLayoutEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  useScrollReveal(pageRef);

  return (
    <>
      {introPhase && introPhase !== "blank" && (
        <div
          className="site-intro"
          data-phase={introPhase}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.animationName === "intro-out") finishLogo();
          }}
        >
          <div className="site-intro-wordmark">
            <img src={assetUrl("footer-icon-tooth.png")} alt="" width="48" height="48" />
            <span>{clinicName}</span>
          </div>
        </div>
      )}
      <div className="site-shell" id="home" data-intro={introPhase} ref={pageRef} onFocusCapture={introPhase ? dismissIntro : undefined}>
        <SiteHeader onConsultation={openConsultation} />
        <main>
          <ImplantHero onConsultation={openConsultation} />
          <ImplantProblems onConsultation={openConsultation} />
          <DailyLife />
          <ImplantTreatment onConsultation={openConsultation} />
          <PatientStories onConsultation={openConsultation} />
          <ConsultationPlan onConsultation={openConsultation} />
          <ImplantPricing onConsultation={openConsultation} />
          <ImplantFaq onConsultation={openConsultation} />
          <ConsultationBooking />
        </main>
        <SiteFooter />
        <ConsultationDialog dialogRef={dialogRef} />
      </div>
    </>
  );
}
