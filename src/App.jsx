import { useId, useLayoutEffect, useRef, useState } from "react";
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
import { clinicName } from "./clinic.js";
import { useScrollReveal } from "./useScrollReveal.js";
import { useSiteIntro } from "./useSiteIntro.js";

const features = [
  { image: "implants", title: <>4–6 implants<br />per arch</>, description: "A secure foundation for your new teeth" },
  { image: "same-day-teeth", title: "Same-day teeth", description: "Temporary fixed teeth for eligible patients" },
  { image: "dental-arches", title: <>One or both<br />arches</>, description: "Treatment tailored to your needs" },
  { image: "no-adhesive", title: <>No denture<br />adhesive</>, description: "Fixed, implant-supported restorations" },
];

const benefits = [
  { icon: "tooth", label: <>Fixed,<br />non-removable teeth</> },
  { icon: "treatment-plan", label: <>Personalized<br />treatment planning</> },
  { icon: "calendar", label: <>Same-day temporary<br />teeth for eligible patients</> },
];

function SiteHeader({ onConsultation }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigationId = useId();
  const menuButton = useRef(null);

  function openFromNavigation() {
    if (menuOpen) menuButton.current.focus();
    setMenuOpen(false);
    onConsultation();
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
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
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav className="site-nav" id={navigationId} aria-label="Main navigation" data-open={menuOpen}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#implant-treatment" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#patient-stories" onClick={() => setMenuOpen(false)}>Patient Stories</a>
        <a href="#contacts" onClick={() => setMenuOpen(false)}>Contacts</a>
        <button type="button" className="pill header-cta" onClick={openFromNavigation}>Book A Consultation</button>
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
          <p className="hero-eyebrow">Full-Arch Dental Implants · All-on-4</p>
          <h1 id="hero-title" className="hero-title">
            <span>Fixed Teeth.</span>
            <span>Clear Costs.</span>
            <em>No Guessing</em>
            <span>About the Process.</span>
          </h1>
          <p className="hero-description">
            Replace failing or missing teeth with a secure, implant-supported smile. Understand your treatment options, timeline and expected cost before you decide.
          </p>
          <button type="button" className="pill hero-cta" onClick={onConsultation}>
            Schedule My Consultation
            <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
          </button>
          <p className="hero-note">Understand your options before committing to treatment.</p>
        </div>
        <div className="hero-portrait">
          <img src={assetUrl("hero-portrait.webp")} alt="A smiling man" width="714" height="741" fetchPriority="high" />
        </div>
        <ul className="implant-features" id="services" aria-label="Full-arch implant options">
          {features.map(({ image, title, description }) => (
            <li className="implant-feature" key={image}>
              <img className={`feature-image feature-image--${image}`} src={assetUrl(`${image}.webp`)} alt="" />
              <h2>{title}</h2>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
      <ul className="hero-benefits" aria-label="Treatment benefits">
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
  const [review, setReview] = useState(false);
  const titleId = useId();
  const formRef = useRef(null);

  function reviewRequest(event) {
    event.preventDefault();
    setReview(true);
  }

  return (
    <dialog
      className="consultation-dialog"
      aria-labelledby={titleId}
      ref={dialogRef}
      onClose={() => {
        formRef.current.reset();
        setReview(false);
      }}
    >
      <button type="button" className="dialog-close" onClick={() => dialogRef.current.close()}>Close</button>
      <h2 id={titleId}>Schedule a consultation</h2>
      <p>Online booking is currently unavailable.</p>
      <form className="consultation-form" ref={formRef} onSubmit={reviewRequest}>
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <button className="pill" type="submit">Review request</button>
        {review && <p role="status">Your details are ready. Online booking must be connected to submit a request.</p>}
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
