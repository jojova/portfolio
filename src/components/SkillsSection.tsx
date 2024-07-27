import SkillIconWithText from './common/SkillIconWithText';
import {
  FaReact,
  FaNodeJs,
  FaAws,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaJava,
} from 'react-icons/fa';
import {
  SiNestjs,
  SiTypescript,
  SiJavascript,
  SiPostman,
  SiTailwindcss,
  SiGooglecloud,
} from 'react-icons/si';
import { BiLogoPostgresql } from 'react-icons/bi';
import { TbApi } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';

const SkillsSection = () => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-[#3D4365] p-4 lg:h-[92vh] lg:w-[71vw]">
      <h1 className="text-2xl font-semibold text-[#76ABAE] lg:text-3xl">
        Skills
      </h1>
      <div className="grid h-full w-full grid-cols-4 grid-rows-4 gap-x-[2vh] lg:gap-0">
        <SkillIconWithText icon={FaReact} hoverColor="#017FA5" text="React" />
        <SkillIconWithText
          icon={FaNodeJs}
          hoverColor="#68A063"
          text="Node.js"
        />
        <SkillIconWithText icon={SiNestjs} hoverColor="#ED1543" text="NestJS" />
        <SkillIconWithText
          icon={SiTypescript}
          hoverColor="#2D79C7"
          text="TypeScript"
        />
        <SkillIconWithText
          icon={SiJavascript}
          hoverColor="#F7E018"
          text="JavaScript"
        />
        <SkillIconWithText
          icon={BiLogoPostgresql}
          hoverColor="#2F6792"
          text="PostgreSQL"
        />
        <SkillIconWithText icon={TbApi} hoverColor="#EE6D3F" text="REST APIs" />
        <SkillIconWithText
          icon={FaAws}
          hoverColor="#FF9A00"
          text="Amazon Web Services"
        />
        <SkillIconWithText icon={FaGitAlt} hoverColor="#F05033" text="Git" />
        <SkillIconWithText
          icon={SiPostman}
          hoverColor="#EE6D3F"
          text="Postman"
        />
        <SkillIconWithText icon={FaHtml5} hoverColor="#E54C21" text="HTML" />
        <SkillIconWithText icon={FaCss3Alt} hoverColor="#2465F1" text="CSS" />
        <SkillIconWithText
          icon={SiTailwindcss}
          hoverColor="#38BDF8"
          text="Tailwind CSS"
        />
        <SkillIconWithText icon={FaJava} hoverColor="#5283A2" text="Java" />
        <SkillIconWithText
          icon={SiGooglecloud}
          hoverColor="#4285F4"
          text="Google Cloud Platform"
        />
        <SkillIconWithText
          icon={VscVscode}
          hoverColor="#008AD3"
          text="VS Code"
        />
      </div>
    </div>
  );
};

export default SkillsSection;
