import Image from "next/image";
import { PhoneIcon } from "@/components/Icons";
import { FORM_SECTION_ID, IMAGES, NAV_LINKS, PHONE_HREF, PHONE_NUMBER, SITE_NAME } from "@/lib/constants";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <a href="#top" className="header-logo" aria-label={`${SITE_NAME} home`}>
          <Image src={IMAGES.logo} alt={SITE_NAME} sizes="230px" priority />
        </a>
        <nav className="header-nav" aria-label="Page sections">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a href={PHONE_HREF} className="header-phone" aria-label={`Call ${PHONE_NUMBER}`}>
            <PhoneIcon className="btn-icon" />
            <span>{PHONE_NUMBER}</span>
          </a>
          <a href={`#${FORM_SECTION_ID}`} className="btn btn-blue btn-sm">
            <span className="only-wide">Find out if you Qualify</span>
            <span className="only-narrow">Qualify</span>
          </a>
        </div>
      </div>
    </header>
  );
}
