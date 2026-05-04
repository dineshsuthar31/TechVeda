import Button from "@/components/ui/Button";
import styles from "./Footer.module.css";
import { FooterColumn } from "@/types";

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Services",
    links: ["Web Development", "Mobile Apps", "AI / ML", "SaaS Products", "UI/UX Design", "DevOps"],
  },
  {
    heading: "Company",
    links: ["About Us", "Portfolio", "Case Studies", "Careers", "Blog", "Partners"],
  },
  {
    heading: "Support",
    links: ["Privacy Policy", "Terms of Service", "NDA Template", "Support Portal", "Status Page", "Sitemap"],
  },
];

const SOCIAL_LINKS = [
  { label: "X", href: "#" },
  { label: "in", href: "#" },
  { label: "GH", href: "#" },
  { label: "YT", href: "#" },
];

interface FooterProps {
  onCTA: () => void;
}

export default function Footer({ onCTA }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaTitle}>Let&apos;s Build Your Next Big Thing</h2>
          <p className={styles.ctaDesc}>
            Join 80+ global companies that trust TechVeda to turn ambitious
            ideas into industry-leading products.
          </p>
          <Button variant="white" size="lg" onClick={onCTA}>
            Schedule Free Consultation →
          </Button>
        </div>

        {/* Footer grid */}
        <div className={styles.grid}>
          {/* Brand column */}
          <div className={styles.brand}>
            <span className={styles.brandName}>
              TechVeda<span className={styles.brandDot}>.</span>
            </span>
            <p className={styles.brandDesc}>
              Premium software development studio crafting scalable products for
              global startups and enterprises. Ahmedabad, India.
            </p>
            <div className={styles.socials}>
              {SOCIAL_LINKS.map((s) => (
                <a key={s.label} href={s.href} className={styles.socialLink} aria-label={s.label}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className={styles.col}>
              <h4 className={styles.colHeading}>{col.heading}</h4>
              <ul className={styles.colList}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={styles.colLink}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p>© {year} TechVeda Solutions Pvt. Ltd. — Ahmedabad, Gujarat, India. All rights reserved.</p>
          <p>Crafted with ❤️ in India · Trusted Globally</p>
        </div>
      </div>
    </footer>
  );
}
