import Image from "next/image";
import { IMAGES, PHONE_HREF, PHONE_NUMBER, SITE_NAME, SITE_URL } from "@/lib/constants";

const LINKS = [
  { label: "Privacy Policy", href: `${SITE_URL}/privacy-policy/` },
  { label: "Terms & Conditions", href: `${SITE_URL}/terms-conditions/` },
  { label: "Disclaimer", href: `${SITE_URL}/disclaimer/` },
] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Image src={IMAGES.logo} alt={SITE_NAME} sizes="210px" />
          <p>
            New patients: <a href={PHONE_HREF}>{PHONE_NUMBER}</a>
          </p>
        </div>
        <p className="footer-legal">
          This page is for general information and is not medical advice. Treatment is provided only
          after a clinical evaluation, and individual results vary. If you are in crisis or thinking
          about suicide, call or text <a href="tel:988">988</a> at any time.
        </p>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE_NAME}
          </span>
          <nav aria-label="Legal">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
