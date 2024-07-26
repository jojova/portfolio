import { FaReact, FaAws, FaGitAlt, FaNodeJs } from 'react-icons/fa';
import {
  SiNestjs,
  SiTypescript,
  SiPostman,
  SiTailwindcss,
} from 'react-icons/si';
import { BiLogoPostgresql } from 'react-icons/bi';
import { TbApi } from 'react-icons/tb';

const ExperienceSection = () => {
  return (
    <div className="custom-scrollbar flex h-full w-full flex-col items-center gap-y-4 overflow-y-auto rounded-xl lg:h-[92vh] lg:w-[71vw] lg:px-4">
      <div className="flex h-fit w-full flex-col gap-y-4 rounded-lg bg-[#3D4365] p-4">
        <h2 className="text-2xl font-bold text-[#DFD5D6] lg:text-3xl">
          Software Engineer Intern
        </h2>

        <div className="flex flex-col items-start justify-between lg:flex-row lg:items-center">
          <h2 className="text-lg font-semibold text-[#DFD5D6]">
            Visteon Corporation • Trivandrum, India
          </h2>
          <h2 className="text-lg font-semibold text-[#DFD5D6]">
            January 2024 - June 2024
          </h2>
        </div>

        <div className="flex flex-col gap-y-2">
          <h2 className="text-lg font-normal text-[#DFD5D6]">
            • Spearheaded the development and optimization of the Admin Web
            Portal for Visteon’s Android app store "AllGo", enhancing
            administrative oversight of apps, OEMs, and geographic data.
          </h2>
          <h2 className="text-lg font-normal text-[#DFD5D6]">
            • Actively participated in Visteon’s regional CSR initiatives,
            focused on projects aimed at improving the quality of life for
            disabled individuals through innovative community engagement
            strategies.
          </h2>
        </div>

        <div className="flex flex-col gap-x-2">
          <h2 className="text-xl font-semibold text-[#DFD5D6]">
            Tech Stack Utilized
          </h2>

          <div className="flex items-center gap-x-4">
            <FaReact className="text-3xl text-[#DFD5D6]" title="React" />
            <SiNestjs className="text-3xl text-[#DFD5D6]" title="NestJS" />
            <SiTypescript
              className="text-3xl text-[#DFD5D6]"
              title="TypeScript"
            />
            <BiLogoPostgresql
              className="text-3xl text-[#DFD5D6]"
              title="PostgreSQL"
            />
            <TbApi className="text-3xl text-[#DFD5D6]" title="Rest APIs" />
            <FaAws
              className="text-3xl text-[#DFD5D6]"
              title="Amazon Web Services"
            />
            <FaGitAlt className="text-3xl text-[#DFD5D6]" title="Git" />
            <SiPostman className="text-3xl text-[#DFD5D6]" title="Postman" />
            <SiTailwindcss
              className="text-3xl text-[#DFD5D6]"
              title="Tailwind CSS"
            />
          </div>
        </div>
      </div>

      <div className="flex h-fit w-full flex-col gap-y-4 rounded-lg bg-[#3D4365] p-4">
        <h2 className="text-2xl font-bold text-[#DFD5D6] lg:text-3xl">
          Software Engineer Intern
        </h2>

        <div className="flex flex-col items-start justify-between lg:flex-row lg:items-center">
          <h2 className="text-lg font-semibold text-[#DFD5D6]">
            Homomorphic Software Pvt. Ltd. • Kochi, India
          </h2>
          <h2 className="text-lg font-semibold text-[#DFD5D6]">
            May 2023 - July 2023
          </h2>
        </div>

        <div className="flex flex-col gap-y-2">
          <h2 className="text-lg font-normal text-[#DFD5D6]">
            • Contributed to the creation of an online asset management system.
          </h2>
          <h2 className="text-lg font-normal text-[#DFD5D6]">
            • Developed RESTful APIs and seamlessly integrated them with the
            frontend.
          </h2>
          <h2 className="text-lg font-normal text-[#DFD5D6]">
            • Employed technologies such as React, TypeScript, Express,
            PostgreSQL, and AWS components such as Relational Database Service,
            Lambda, EC2, API Gateway, etc.
          </h2>
        </div>

        <div className="flex flex-col gap-x-2">
          <h2 className="text-xl font-semibold text-[#DFD5D6]">
            Tech Stack Utilized
          </h2>

          <div className="flex items-center gap-x-4">
            <FaReact className="text-3xl text-[#DFD5D6]" title="React" />
            <FaNodeJs className="text-3xl text-[#DFD5D6]" title="Node.js" />
            <SiTypescript
              className="text-3xl text-[#DFD5D6]"
              title="TypeScript"
            />
            <BiLogoPostgresql
              className="text-3xl text-[#DFD5D6]"
              title="PostgreSQL"
            />
            <TbApi className="text-3xl text-[#DFD5D6]" title="Rest APIs" />
            <FaAws
              className="text-3xl text-[#DFD5D6]"
              title="Amazon Web Services"
            />
            <FaGitAlt className="text-3xl text-[#DFD5D6]" title="Git" />
            <SiPostman className="text-3xl text-[#DFD5D6]" title="Postman" />
            <SiTailwindcss
              className="text-3xl text-[#DFD5D6]"
              title="Tailwind CSS"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;
