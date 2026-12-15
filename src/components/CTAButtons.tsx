import { ArrowIcon, PhoneIcon } from "@/components/Icons";
import { FORM_SECTION_ID, PHONE_HREF, PHONE_NUMBER } from "@/lib/constants";

type ButtonProps = { variant: "blue" | "cyan" | "white" | "outline"; className?: string };

/** Primary CTA: scrolls to the on-page lead form. */
export function QualifyButton({ variant, className = "" }: ButtonProps) {
  return (
    <a href={`#${FORM_SECTION_ID}`} className={`btn btn-${variant} ${className}`.trim()}>
      <span>Find out if you Qualify</span>
      <ArrowIcon className="btn-arrow" />
    </a>
  );
}

/** Primary CTA: click to call. */
export function CallButton({ variant, className = "" }: ButtonProps) {
  return (
    <a href={PHONE_HREF} className={`btn btn-${variant} ${className}`.trim()}>
      <PhoneIcon className="btn-icon" />
      <span>Call {PHONE_NUMBER}</span>
    </a>
  );
}
