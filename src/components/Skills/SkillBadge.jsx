import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiHtml5,
  SiCss3,
  SiPython,
  SiDocker,
  SiAmazonwebservices,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiExpress,
  SiTailwindcss,
  SiBootstrap,
  SiPostman,
  SiVscodium,
  SiDjango,
  SiFastapi,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbApi, TbLetterC } from "react-icons/tb";

const iconMap = {
  html: SiHtml5,
  css: SiCss3,
  react: SiReact,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  node: SiNodedotjs,
  express: SiExpress,
  api: TbApi,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  javascript: SiJavascript,
  java: FaJava,
  python: SiPython,
  c: TbLetterC,
  git: SiGit,
  github: SiGithub,
  vscode: SiVscodium,
  postman: SiPostman,
  docker: SiDocker,
  aws: SiAmazonwebservices,
  fastapi: SiFastapi,
  django: SiDjango,
};

export default function SkillBadge({ name, icon }) {
  const IconComponent = iconMap[icon];
  return (
    <div className="skill-badge">
      {IconComponent && <IconComponent className="skill-badge__icon" />}
      <span className="skill-badge__name">{name}</span>
    </div>
  );
}
