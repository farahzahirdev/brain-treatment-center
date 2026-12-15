import Image from "next/image";
import { QualifyButton } from "@/components/CTAButtons";
import { CONDITIONS_SECTION_ID, IMAGES, OTHER_CONDITIONS } from "@/lib/constants";

export default function Conditions() {
  return (
    <section id={CONDITIONS_SECTION_ID} className="cond" aria-labelledby="cond-heading">
      <div className="wrap">
        <h2 id="cond-heading">Conditions we treat</h2>
        <ul className="cond-grid">
          <li className="cond-lead">
            <Image src={IMAGES.depression} alt="" fill sizes="(min-width: 1001px) 600px, 92vw" />
            <div>
              <h3>Depression (MDD)</h3>
              <p>
                When medication or talk therapy hasn&rsquo;t helped enough, TMS offers a different
                route. You stay awake, there is no anesthesia, and sessions run about 30 minutes.
              </p>
            </div>
          </li>
          {OTHER_CONDITIONS.map((condition) => (
            <li key={condition.name}>
              <h3>{condition.name}</h3>
              <p>{condition.text}</p>
            </li>
          ))}
          <li className="cond-cta">
            <p>Not sure if TMS is right for you?</p>
            <QualifyButton variant="blue" className="btn-sm" />
          </li>
        </ul>
        <p className="cond-note">
          TMS equipment is FDA-cleared for major depressive disorder and OCD, and the MeRT system
          is FDA-cleared for PTSD. Use for other conditions listed here is off-label. Results vary,
          and treatment is not right for everyone.
        </p>
      </div>
    </section>
  );
}
