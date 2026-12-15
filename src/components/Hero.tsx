import { getImageProps } from "next/image";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { IMAGES } from "@/lib/constants";

export default function Hero() {
  const common = { alt: "", sizes: "100vw", quality: 90, priority: true } as const;
  const { props: wide } = getImageProps({ ...common, src: IMAGES.heroWide });
  const { props: tablet } = getImageProps({ ...common, src: IMAGES.heroTablet });
  const { props: portrait } = getImageProps({ ...common, src: IMAGES.heroPortrait });

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <picture>
          <source media="(min-width: 1101px)" srcSet={wide.srcSet} sizes="100vw" />
          <source media="(min-width: 601px)" srcSet={tablet.srcSet} sizes="100vw" />
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img {...portrait} className="hero-img" />
        </picture>
        <span className="hero-overlay" />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 id="hero-heading">Recover brain function with personalized TMS therapy</h1>
          <p className="hero-lead">
            Gentle, noninvasive brain stimulation tailored to your unique brainwave patterns. A
            drug-free option for depression and anxiety when other treatments haven&rsquo;t been
            enough.
          </p>
          <div className="cta-row">
            <QualifyButton variant="cyan" />
            <CallButton variant="white" />
          </div>
          <p className="hero-note">Your consultation is free. Serving Newport Beach and Orange County.</p>
        </div>
      </div>
    </section>
  );
}
