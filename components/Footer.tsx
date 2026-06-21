import { useTranslations } from "next-intl";
import { socials } from "@/data/socials";
import styles from "./Footer.module.css";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className={styles.root}>
      <div className={styles.title}>{t("title")}</div>
      <ul className={styles.socials}>
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label={social.label}
            >
              <social.icon size={22} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
