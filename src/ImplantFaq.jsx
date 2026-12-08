import "./implant-faq.css";
import { assetUrl } from "./assetUrl.js";

const questions = [
  {
    question: "How much do full-arch dental implants cost?",
    answer: "Published U.S. pricing for comprehensive full-arch treatment ranges from approximately $25,000 to $35,000 per arch. Your individual cost depends on your oral health, required procedures and restoration materials.",
  },
  {
    question: "What is the difference between All-on-4 and All-on-6?",
    answer: "All-on-4 uses four dental implants to support a complete arch of fixed teeth, while All-on-6 uses six. The recommended number depends on your bone structure, bite, anatomy and clinical needs.",
  },
  {
    question: "Will I get new teeth on the same day?",
    answer: "Eligible patients may receive fixed temporary teeth on surgery day. These teeth are designed for the healing period before your final restoration is completed.",
  },
  {
    question: "Will I be without teeth during treatment?",
    answer: "Many patients qualify for same-day fixed temporary teeth. However, your treatment sequence depends on implant stability, bone quality and other clinical factors.",
  },
  {
    question: "Does dental implant surgery hurt?",
    answer: "Implant surgery is performed using anesthesia. Sedation may also be available. Some soreness, swelling and discomfort are normal during recovery, and your doctor can recommend appropriate pain management.",
  },
  {
    question: "How long does the entire treatment take?",
    answer: "Implant healing and final restoration typically require several months. Some patients complete treatment in approximately 3–6 months, while more complex cases may take longer.",
  },
  {
    question: "What if I have significant bone loss?",
    answer: "Bone loss does not automatically disqualify you from dental implants. Diagnostic imaging helps determine whether alternative implant positions, bone grafting or other treatment approaches are appropriate.",
  },
  {
    question: "Am I too old for dental implants?",
    answer: "There is no universal upper age limit for dental implants. Eligibility depends more on your overall health, oral condition, bone quality and healing capacity than your age alone.",
  },
  {
    question: "Can I eat normally with dental implants?",
    answer: "Fixed implant-supported teeth are designed to improve chewing function. During healing, you will need to follow dietary restrictions. After healing, your doctor will advise you on returning to a broader diet.",
  },
  {
    question: "Will my new teeth look natural?",
    answer: "Your restoration can be customized based on your facial features, tooth shape, shade and smile design. The goal is to create a natural-looking appearance that complements your face.",
  },
  {
    question: "How long do dental implants last?",
    answer: "Dental implants can last for many years with appropriate care. Their longevity depends on oral hygiene, general health, implant stability and regular professional maintenance. Bridges may require repair or replacement over time.",
  },
  {
    question: "How do I clean my new teeth?",
    answer: "Fixed full-arch restorations require daily brushing, cleaning beneath the bridge and regular professional maintenance. Your dental team can recommend suitable cleaning tools and techniques.",
  },
  {
    question: "What happens if an implant fails?",
    answer: "Implant failure is a possible complication. Depending on the cause, treatment may involve implant replacement, additional healing, bone grafting or adjustments to the restoration.",
  },
  {
    question: "Does dental insurance cover implants?",
    answer: "Some insurance plans may cover portions of treatment, such as extractions, examinations or certain restorative procedures. Coverage varies significantly between providers and policies.",
  },
  {
    question: "Can I finance my dental implant treatment?",
    answer: "Financing may be available depending on the practice, lender and your eligibility. Review the interest rate, repayment period and total financing cost before making a decision.",
  },
];

export function ImplantFaq({ onConsultation }) {
  return (
    <section className="implant-faq" id="implant-faq" aria-labelledby="implant-faq-title">
      <h2 className="faq-heading" id="implant-faq-title">
        <span>Everything You Want</span>{" "}
        <span>to Know About</span>{" "}
        <strong>Dental Implants</strong>
      </h2>

      <ol className="faq-items" role="list">
        {questions.map(({ question, answer }, index) => (
          <li key={question}>
            <details className="faq-item" name="implant-faq-questions" open={index === 0}>
              <summary>
                <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{question}</span>
                <img className="faq-chevron" src={assetUrl("faq-chevron.png")} alt="" width="29" height="21" />
              </summary>
              <p>{answer}</p>
            </details>
          </li>
        ))}
      </ol>

      <img className="faq-visual" src={assetUrl("faq-implant-bridge.webp")} alt="A full-arch dental bridge above four implants" width="542" height="408" loading="lazy" />

      <div className="faq-contact">
        <h3>Still Have Questions?</h3>
        <button className="pill faq-cta" type="button" onClick={onConsultation}>
          Schedule My Consultation
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
      </div>
    </section>
  );
}
