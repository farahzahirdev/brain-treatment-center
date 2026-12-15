import depression from "../../public/images/depression.webp";
import drKim from "../../public/images/dr-kim.webp";
import fox5 from "../../public/images/fox5.webp";
import heroPortrait from "../../public/images/hero-portrait.webp";
import heroTablet from "../../public/images/hero-tablet.webp";
import heroWide from "../../public/images/hero-wide.webp";
import logo from "../../public/images/logo.png";
import mapImg from "../../public/images/map.webp";
import record from "../../public/images/record.webp";
import personalize from "../../public/images/personalize.webp";

export const SITE_NAME = "Brain Treatment Center Newport Beach";
export const SITE_URL = "https://braintreatmentnewportbeach.com";

/** Imported (not referenced by path) so every image URL carries a content hash. */
export const IMAGES = {
  depression,
  drKim,
  fox5,
  heroPortrait,
  heroTablet,
  heroWide,
  logo,
} as const;

export const FORM_SECTION_ID = "qualify";
export const HOW_SECTION_ID = "how-it-works";
export const CONDITIONS_SECTION_ID = "conditions";
export const CLINIC_SECTION_ID = "our-clinic";
export const FAQ_SECTION_ID = "faq";

export const FORM_ID = "1Ka3Qgz6zqgsBjaMG92E";
export const FORM_IFRAME_ID = `inline-${FORM_ID}`;
export const FORM_NAME = "TMS: New Web Inquiry + Params";
export const FORM_HEIGHT = "2142";

/**
 * New-patient line from the brief. If a separate Twilio tracking number is
 * issued for this page, change these two lines and every CTA follows.
 */
export const PHONE_NUMBER = "(949) 418-1108";
export const PHONE_HREF = "tel:+19494181108";

export const HOURS_LABEL = "Monday to Friday, 9 am to 5 pm";
export const ADDRESS_LINES = ["1601 Dove St #275", "Newport Beach, CA 92660"] as const;
/** The clinic's Google listing, the same one its own website embeds (33.66441, -117.86653). */
export const MAPS_URL = "https://www.google.com/maps?cid=14047365927885648856";
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  "Brain Treatment Center, 1601 Dove St #275, Newport Beach, CA 92660",
)}&ll=33.66441,-117.8665344&z=15&output=embed`;

export const NAV_LINKS = [
  { label: "How it works", href: `#${HOW_SECTION_ID}` },
  { label: "Conditions", href: `#${CONDITIONS_SECTION_ID}` },
  { label: "Our clinic", href: `#${CLINIC_SECTION_ID}` },
  { label: "FAQ", href: `#${FAQ_SECTION_ID}` },
] as const;

/** TRICARE covers eligible TMS for depression only, never MeRT. Keep that qualifier. */
export const TRUST_ITEMS = [
  { icon: "shield", title: "FDA-cleared equipment", text: "TMS cleared for depression since 2008" },
  { icon: "leaf", title: "Drug-free", text: "No medication involved" },
  { icon: "wave", title: "Noninvasive", text: "No surgery, no anesthesia" },
  { icon: "star", title: "In-network with TRICARE", text: "For eligible depression TMS" },
] as const;

export const STEPS = [
  {
    title: "Record",
    text: "A qEEG and an EKG measure your brainwaves and heart rhythm. Small sensors rest on your scalp. It is painless, and nothing is stimulated.",
    image: record,
    alt: "Patient sitting with eyes closed while wearing an EEG headset",
  },
  {
    title: "Map",
    text: "Our clinical team reads your results alongside your symptoms and history, looking for areas where communication may be disrupted.",
    image: mapImg,
    alt: "Clinician pointing to brain maps in a qEEG report on a tablet",
  },
  {
    title: "Personalize",
    text: "Those findings shape a stimulation protocol made for you. With MeRT, we repeat your brain map every 10 treatments to follow your progress.",
    image: personalize,
    alt: "Technician positioning the magnetic coil above a relaxed patient in a treatment chair",
  },
] as const;

export const OTHER_CONDITIONS = [
  { name: "PTSD", text: "Nightmares, constant alertness and memories that intrude on daily life." },
  { name: "Anxiety", text: "Ongoing worry, panic attacks and high stress." },
  { name: "TBI and concussion", text: "Headaches, fog and other lingering effects of a head injury." },
  { name: "Autism (ASD)", text: "Individualized protocols for children and adults." },
  { name: "ADHD", text: "Trouble with attention, impulsivity and restlessness." },
  { name: "Insomnia", text: "Difficulty falling asleep, staying asleep or feeling rested." },
  { name: "Cognitive performance", text: "Support for focus and mental sharpness." },
  { name: "Memory and dementia", text: "Care for memory concerns, alongside other therapies." },
  { name: "Parkinson’s", text: "Supportive care alongside your neurology plan." },
  { name: "Stroke recovery", text: "Support with the after-effects of a stroke." },
  { name: "Long-haul COVID", text: "Symptoms that remain after the infection has passed." },
] as const;

export const STATS = [
  { value: "6,000+", label: "patients treated" },
  { value: "130,000+", label: "treatments delivered" },
  { value: "20,000+", label: "EEGs reviewed" },
] as const;

/** Answers follow the clinic's own FAQ and TMS pages. */
export const FAQS = [
  {
    q: "Does TMS hurt?",
    a: "Most people feel tapping and some scalp discomfort at first, and it usually eases. A mild headache is the most common side effect. Seizure is rare, and we screen for risk factors before you start.",
  },
  {
    q: "How long does treatment take?",
    a: "Plan on sessions of about 30 minutes, five days a week. A TMS course usually runs 4 to 6 weeks. We give you a schedule at your consultation.",
  },
  {
    q: "What happens after I reach out?",
    a: "Our New Patient Coordinator calls you for a free consultation, answers your questions and talks through costs. If you want to go ahead, we book your evaluation.",
  },
] as const;

export const FOX_VIDEO_ID = "n_I0n8tImug";
