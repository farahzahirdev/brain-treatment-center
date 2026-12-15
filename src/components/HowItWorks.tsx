import Image from "next/image";
import Brainwaves from "@/components/Brainwaves";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import Reveal from "@/components/Reveal";
import { HOW_SECTION_ID, STEPS } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section id={HOW_SECTION_ID} className="how" aria-labelledby="how-heading">
      <div className="wrap how-head">
        <h2 id="how-heading">Treatment planned around your own brain map</h2>
        <p>
          MeRT&reg; (Magnetic e-Resonance Therapy) is our EEG-guided approach to TMS. We measure
          how your brain is working first, then plan treatment from what we find.
        </p>
      </div>

      <Reveal className="how-stage">
        <Brainwaves id="how-wave" className="how-wave" />
        <ol className="wrap how-steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <div className="how-photo">
                <Image src={step.image} alt={step.alt} fill sizes="(min-width: 821px) 30vw, 92vw" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="wrap">
        <dl className="paths">
          <div>
            <dt>Standard TMS</dt>
            <dd>
              FDA-cleared for major depressive disorder in adults. Many plans cover it when their
              criteria are met, and TRICARE covers eligible treatment with preauthorization.
            </dd>
          </div>
          <div>
            <dt>EEG-guided MeRT&reg;</dt>
            <dd>
              Personalized with your qEEG and EKG, for depression and a wider range of conditions.
              MeRT is self-pay and is not covered by TRICARE.
            </dd>
          </div>
        </dl>
        <div className="paths-foot">
          <p>
            <strong>Veterans, service members and military families:</strong> we&rsquo;ll check your
            TRICARE eligibility and request preauthorization for you.
          </p>
          <div className="cta-row">
            <QualifyButton variant="blue" />
            <CallButton variant="outline" />
          </div>
        </div>
      </div>
    </section>
  );
}
