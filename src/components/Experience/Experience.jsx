import SectionHeading from "../SectionHeading/SectionHeading";
import ExperienceItem from "./ExperienceItem";
import { experience } from "../../data/content";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionHeading number="04" title="Experience" />
        <div className="exp-timeline">
          {experience.map((item, i) => (
            <ExperienceItem key={item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
