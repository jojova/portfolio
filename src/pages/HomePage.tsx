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
import profilePicture from '../assets/profilePicture.jpeg';
import Navbar from '../components/Navbar';
import IntroductionCard from '../components/IntroductionCard';
import SkillIconWithText from '../components/SkillIconWithText';

const HomePage = () => {
  return (
    <div className="flex w-full max-w-6xl flex-col items-center px-4 lg:px-0">
      {/* Top Section */}
      <div className="flex w-full flex-col justify-between gap-4 lg:flex-row">
        <Navbar />
        <IntroductionCard />
        <img
          src={profilePicture}
          alt="Profile Picture"
          className="pointer-events-none my-auto max-h-[200px] w-full rounded-xl object-contain lg:h-full lg:w-auto"
        />
      </div>

      {/* Bottom Section - Skills */}
      <div className="mt-4 w-full rounded-xl bg-[#3D4365] p-4">
        <h2 className="text-center text-xl font-semibold text-white">Skills</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
          <SkillIconWithText icon={FaReact} hoverColor="#017FA5" text="React" />
          <SkillIconWithText
            icon={FaNodeJs}
            hoverColor="#68A063"
            text="Node.js"
          />
          <SkillIconWithText
            icon={SiNestjs}
            hoverColor="#ED1543"
            text="NestJS"
          />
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
          <SkillIconWithText
            icon={TbApi}
            hoverColor="#EE6D3F"
            text="REST APIs"
          />
          <SkillIconWithText
            icon={FaAws}
            hoverColor="#FF9A00"
            text="Amazon Web Services"
            isTextSmall={true}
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
            isTextSmall={true}
          />
          <SkillIconWithText
            icon={VscVscode}
            hoverColor="#008AD3"
            text="VS Code"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
