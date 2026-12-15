"use client";

import { useState } from "react";
import { CallButton } from "@/components/CTAButtons";
import { FAQS, FAQ_SECTION_ID } from "@/lib/constants";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id={FAQ_SECTION_ID} className="faq" aria-labelledby="faq-heading">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <h2 id="faq-heading">Common questions</h2>
          <p>Ask our New Patient Coordinator anything else. The call is free.</p>
          <CallButton variant="outline" />
        </div>
        <div className="faq-list">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q} className={`faq-item${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {item.q}
                  </button>
                </h3>
                <div id={`faq-a-${index}`} className="faq-answer" role="region" aria-labelledby={`faq-q-${index}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
