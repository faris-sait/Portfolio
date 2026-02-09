import { personalInfo } from "../../data/content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__name">{personalInfo.name}</p>
      <p className="footer__copy">
        Copyright &copy; {new Date().getFullYear()} {personalInfo.name} | All
        Rights Reserved
      </p>
    </footer>
  );
}
