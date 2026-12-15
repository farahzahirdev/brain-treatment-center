import Image from "next/image";
import { QualifyButton } from "@/components/CTAButtons";
import FoxVideo from "@/components/FoxVideo";
import { CLINIC_SECTION_ID, IMAGES, STATS } from "@/lib/constants";

export default function Clinic() {
  return (
    <section id={CLINIC_SECTION_ID} className="clinic" aria-labelledby="clinic-heading">
      <div className="wrap">
        <h2 id="clinic-heading">The clinic where MeRT began</h2>
        <p className="clinic-lead">
          The first in the world to guide TMS with EEG, and an internationally recognized leader
          in personalized neuromodulation.
        </p>
        <dl className="stats-row">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="wrap people">
        <div className="kim-photo">
          <Image
            src={IMAGES.drKim}
            alt="Dr. Julie Kim, Medical Director"
            fill
            sizes="(min-width: 821px) 38vw, 92vw"
          />
        </div>
        <div className="kim-bio">
          <h3>Dr. Julie Kim, M.D., FACP</h3>
          <p className="kim-role">Medical Director since 2013</p>
          <p>
            Dr. Kim is a board-certified internist with over 20 years of medical experience and a
            Fellow of the American College of Physicians. Dr. Kim sets the clinical standards for
            our care, including how brain maps guide each treatment plan, and leads training for
            other physicians in MeRT.
          </p>
          <div className="cta-row kim-cta">
            <QualifyButton variant="blue" />
          </div>
          <figure className="fox">
            <FoxVideo />
            <figcaption>
              <strong>Featured on FOX 5 News.</strong> Watch Dr. Kim answer questions about MeRT and
              who it may help.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
