// src/components/layout/Footer.tsx

import styles from "./Footer.module.scss";
import { Github, Linkedin, Mail } from "lucide-react";
import me from "../../data/me.json";
import footerData from "../../data/footer.json";

interface FooterProps {
  id: string;
}

const Footer = ({ id }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const renderIcon = (iconId: string) => {
    switch (iconId) {
      case "github":
        return <Github size={18} />;
      case "linkedin":
        return <Linkedin size={18} />;
      case "email":
        return <Mail size={18} />;
      default:
        return null;
    }
  };

  return (
    <footer id={id} className={`${styles.footer} section-target`}>
      <div className={styles.container}>
        <div className={styles.content}>
          {/* Coluna 1: Sobre Mim */}
          <div className={styles.about}>
            <h3>Sobre Mim</h3>
            <p className={styles.name}>{me.name}</p>
            <p className={styles.role}>{me.role}</p>
            <p>{footerData.about}</p>
          </div>

          {/* Coluna 2: Contato */}
          <div className={styles.contact}>
            <h3>Contato</h3>
            <ul>
              {footerData.contacts.map((contact) => (
                <li key={contact.id}>
                  <a
                    href={contact.url}
                    target={contact.id !== "email" ? "_blank" : "_self"}
                    rel={contact.id !== "email" ? "noopener noreferrer" : undefined}
                  >
                    {renderIcon(contact.id)}
                    <span>{contact.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Sobre este Site */}
          <div className={styles.siteInfo}>
            <h3>{footerData.specialty.title}</h3>
            <p>{footerData.specialty.description}</p>
          </div>
        </div>

        <div className={styles.copyright}>
          <p>© {currentYear} {me.name}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;