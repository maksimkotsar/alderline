import "./implant-faq.css";
import { assetUrl } from "./assetUrl.js";
import { localize } from "./locale.js";

const questions = [
  {
    question: localize("How much do full-arch dental implants cost?", "Сколько стоит восстановление всей челюсти на имплантах?"),
    answer: localize("Published U.S. pricing for comprehensive full-arch treatment ranges from approximately $25,000 to $35,000 per arch. Your individual cost depends on your oral health, required procedures and restoration materials.", "По опубликованным данным, комплексное лечение в США стоит примерно от 25 000 до 35 000 долларов за одну челюсть. Ваша смета зависит от состояния полости рта, необходимых процедур и материалов протеза."),
  },
  {
    question: localize("What is the difference between All-on-4 and All-on-6?", "Чем All-on-4 отличается от All-on-6?"),
    answer: localize("All-on-4 uses four dental implants to support a complete arch of fixed teeth, while All-on-6 uses six. The recommended number depends on your bone structure, bite, anatomy and clinical needs.", "При All-on-4 несъёмный протез на всю челюсть опирается на четыре импланта, при All-on-6 — на шесть. Врач выбирает количество с учётом костной ткани, прикуса, анатомии и вашей клинической ситуации."),
  },
  {
    question: localize("Will I get new teeth on the same day?", "Можно ли получить новые зубы в день операции?"),
    answer: localize("Eligible patients may receive fixed temporary teeth on surgery day. These teeth are designed for the healing period before your final restoration is completed.", "Если есть показания, врач может установить временный несъёмный протез в день операции. Он рассчитан на период заживления до установки постоянного протеза."),
  },
  {
    question: localize("Will I be without teeth during treatment?", "Останусь ли я без зубов во время лечения?"),
    answer: localize("Many patients qualify for same-day fixed temporary teeth. However, your treatment sequence depends on implant stability, bone quality and other clinical factors.", "Многим пациентам можно установить временный несъёмный протез в день операции. Порядок лечения зависит от стабильности имплантов, качества костной ткани и других клинических факторов."),
  },
  {
    question: localize("Does dental implant surgery hurt?", "Больно ли устанавливать импланты?"),
    answer: localize("Implant surgery is performed using anesthesia. Sedation may also be available. Some soreness, swelling and discomfort are normal during recovery, and your doctor can recommend appropriate pain management.", "Импланты устанавливают под анестезией. В некоторых случаях доступна седация. В период восстановления возможны умеренная болезненность, отёк и дискомфорт. Врач подскажет, как облегчить боль."),
  },
  {
    question: localize("How long does the entire treatment take?", "Сколько длится всё лечение?"),
    answer: localize("Implant healing and final restoration typically require several months. Some patients complete treatment in approximately 3–6 months, while more complex cases may take longer.", "На приживление имплантов и установку постоянного протеза обычно уходит несколько месяцев. В некоторых случаях лечение занимает около 3–6 месяцев, в более сложных — дольше."),
  },
  {
    question: localize("What if I have significant bone loss?", "Возможна ли имплантация при значительной потере костной ткани?"),
    answer: localize("Bone loss does not automatically disqualify you from dental implants. Diagnostic imaging helps determine whether alternative implant positions, bone grafting or other treatment approaches are appropriate.", "Имплантация может быть возможна и при потере костной ткани. По снимкам врач определит, можно ли установить импланты в другом положении, нужна ли костная пластика или подойдёт иной метод лечения."),
  },
  {
    question: localize("Am I too old for dental implants?", "Есть ли возрастное ограничение для имплантации?"),
    answer: localize("There is no universal upper age limit for dental implants. Eligibility depends more on your overall health, oral condition, bone quality and healing capacity than your age alone.", "Единой верхней возрастной границы нет. Врач учитывает общее здоровье, состояние полости рта, качество костной ткани и способность к заживлению."),
  },
  {
    question: localize("Can I eat normally with dental implants?", "Смогу ли я нормально есть с имплантами?"),
    answer: localize("Fixed implant-supported teeth are designed to improve chewing function. During healing, you will need to follow dietary restrictions. After healing, your doctor will advise you on returning to a broader diet.", "Несъёмные протезы на имплантах помогают восстановить жевательную функцию. Во время заживления нужно соблюдать ограничения в питании. После заживления врач подскажет, как расширить рацион."),
  },
  {
    question: localize("Will my new teeth look natural?", "Будут ли новые зубы выглядеть естественно?"),
    answer: localize("Your restoration can be customized based on your facial features, tooth shape, shade and smile design. The goal is to create a natural-looking appearance that complements your face.", "Форму и оттенок зубов можно подобрать с учётом черт лица и особенностей улыбки, чтобы протез выглядел естественно."),
  },
  {
    question: localize("How long do dental implants last?", "Сколько служат зубные импланты?"),
    answer: localize("Dental implants can last for many years with appropriate care. Their longevity depends on oral hygiene, general health, implant stability and regular professional maintenance. Bridges may require repair or replacement over time.", "При должном уходе импланты могут служить много лет. На срок службы влияют гигиена, общее здоровье, стабильность имплантов и регулярный профессиональный уход. Со временем мосту может потребоваться ремонт или замена."),
  },
  {
    question: localize("How do I clean my new teeth?", "Как ухаживать за новыми зубами?"),
    answer: localize("Fixed full-arch restorations require daily brushing, cleaning beneath the bridge and regular professional maintenance. Your dental team can recommend suitable cleaning tools and techniques.", "Несъёмный протез нужно чистить ежедневно, уделяя внимание пространству под мостом, и регулярно посещать стоматолога для профессионального ухода. Специалисты подберут подходящие средства и покажут, как ими пользоваться."),
  },
  {
    question: localize("What happens if an implant fails?", "Что делать, если имплант не приживётся?"),
    answer: localize("Implant failure is a possible complication. Depending on the cause, treatment may involve implant replacement, additional healing, bone grafting or adjustments to the restoration.", "Имплант может не прижиться или потерять стабильность. В зависимости от причины врач может предложить замену импланта, дополнительное время для заживления, костную пластику или коррекцию протеза."),
  },
  {
    question: localize("Does dental insurance cover implants?", "Покрывает ли страховка имплантацию?"),
    answer: localize("Some insurance plans may cover portions of treatment, such as extractions, examinations or certain restorative procedures. Coverage varies significantly between providers and policies.", "Некоторые страховые полисы оплачивают часть лечения, например осмотры, удаление зубов или отдельные восстановительные процедуры. Объём покрытия зависит от страховщика и условий полиса."),
  },
  {
    question: localize("Can I finance my dental implant treatment?", "Можно ли оплачивать имплантацию частями?"),
    answer: localize("Financing may be available depending on the practice, lender and your eligibility. Review the interest rate, repayment period and total financing cost before making a decision.", "Оплата частями может быть доступна в зависимости от условий клиники, кредитора и результата рассмотрения заявки. Перед решением уточните процентную ставку, срок погашения и полную стоимость финансирования."),
  },
];

export function ImplantFaq({ onConsultation }) {
  return (
    <section className="implant-faq" id="implant-faq" aria-labelledby="implant-faq-title">
      <h2 className="faq-heading" id="implant-faq-title">
        {localize(<><span>Everything You Want</span>{" "}<span>to Know About</span>{" "}<strong>Dental Implants</strong></>, <>Частые вопросы <strong>об имплантации</strong></>)}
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

      <img className="faq-visual" src={assetUrl("faq-implant-bridge.webp")} alt={localize("A full-arch dental bridge above four implants", "Несъёмный зубной мост на четырёх имплантах")} width="542" height="408" loading="lazy" />

      <div className="faq-contact">
        <h3>{localize("Still Have Questions?", "Остались вопросы?")}</h3>
        <button className="pill faq-cta" type="button" onClick={onConsultation}>
          {localize("Schedule My Consultation", "Записаться на консультацию")}
          <img src={assetUrl("arrow-right.png")} alt="" width="38" height="33" />
        </button>
      </div>
    </section>
  );
}
