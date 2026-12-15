"use client";

import { useEffect, useRef } from "react";
import { CallButton } from "@/components/CTAButtons";
import {
  ADDRESS_LINES,
  FORM_HEIGHT,
  FORM_ID,
  FORM_IFRAME_ID,
  FORM_NAME,
  FORM_SECTION_ID,
  HOURS_LABEL,
  MAPS_EMBED_URL,
  MAPS_URL,
} from "@/lib/constants";
import { mountAndBindGhlForm, unmountGhlEmbed } from "@/lib/ghlEmbed";

const FORM_MIN_HEIGHT = "900px";

export default function FinalCta() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const unbind = mountAndBindGhlForm(host, {
      id: FORM_ID,
      name: FORM_NAME,
      height: FORM_HEIGHT,
      iframeId: FORM_IFRAME_ID,
      minHeight: FORM_MIN_HEIGHT,
      borderRadius: "20px",
    });

    const iframe = host.querySelector("iframe");
    iframe?.setAttribute("data-cookie-consent", "true");
    iframe?.setAttribute("data-cookie-consent-provider", "auto");

    return () => {
      unbind();
      unmountGhlEmbed(host);
    };
  }, []);

  return (
    <section className="final" aria-labelledby="final-heading">
      <div className="wrap final-grid">
        <div className="final-side">
          <div className="final-copy">
            <h2 id="final-heading">Schedule your free consultation</h2>
            <p className="final-lead">
              Answer a few quick questions to find out if you qualify. Our New Patient Coordinator
              will walk you through your options, with no obligation to go ahead.
            </p>
            <CallButton variant="blue" />
          </div>
          <div className="final-visit">
            <address className="final-info">
              <p>{HOURS_LABEL}</p>
              <p>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  {ADDRESS_LINES[0]}
                  <br />
                  {ADDRESS_LINES[1]}
                </a>
              </p>
            </address>
            <iframe
              className="final-map"
              src={MAPS_EMBED_URL}
              title="Map showing Brain Treatment Center, 1601 Dove St #275, Newport Beach"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
        <div id={FORM_SECTION_ID} className="final-form">
          <h3>Find out if you Qualify</h3>
          <div ref={hostRef} className="embed-host" style={{ minHeight: FORM_MIN_HEIGHT }} />
        </div>
      </div>
    </section>
  );
}
