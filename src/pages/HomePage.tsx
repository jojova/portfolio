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

const HomePage = () => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-evenly">
      {/* Top Section */}
      <div className="flex h-[39%] w-[93%] justify-between rounded-xl">
        {/* Navbar */}
        <div className="flex h-full w-[12.5%] flex-col items-start justify-between">
          <div className="text-md w-full rounded-lg bg-[#3D4365] py-2 text-center font-semibold text-white">
            Home
          </div>
          <div className="text-md w-full rounded-lg bg-[#3D4365] py-2 text-center font-semibold text-white">
            Experience
          </div>
          <div className="text-md w-full rounded-lg bg-[#3D4365] py-2 text-center font-semibold text-white">
            Projects
          </div>
          <div className="text-md w-full rounded-lg bg-[#3D4365] py-2 text-center font-semibold text-white">
            Contact Me
          </div>
        </div>

        {/* Introduction Card */}
        <div className="flex h-full w-[50%] flex-col items-center justify-evenly rounded-xl bg-[#3D4365] p-4">
          <h2 className="text-6xl font-light text-white">Hello!</h2>
          <h2 className="text-5xl font-light text-white">
            I am{' '}
            <span className="font-semibold text-[#DFD5D6]">
              Joel John Varghese
            </span>
          </h2>
          <h2 className="text-5xl font-light text-white">
            Full Stack Web Developer
          </h2>
        </div>

        {/* Image */}
        <img
          src={profilePicture}
          alt=""
          className="pointer-events-none rounded-xl"
        />
      </div>

      {/* Bottom Section - Skills */}
      <div className="flex h-fit w-[93%] flex-col items-center justify-around gap-y-4 rounded-xl bg-[#3D4365] p-4">
        <h2 className="text-xl font-semibold text-white">Skills</h2>

        <div className="grid grid-cols-4 grid-rows-4 gap-x-2 gap-y-8 lg:grid-cols-8 lg:grid-rows-2">
          <div className="group flex flex-col items-center justify-center">
            <FaReact className="text-3xl text-[#DFD5D6] group-hover:text-[#017FA5]" />
            <h2 className="text-lg text-[#FFFFFF]">React</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <FaNodeJs className="text-3xl text-[#DFD5D6] group-hover:text-[#68A063]" />
            <h2 className="text-lg text-[#FFFFFF]">Node.js</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <SiNestjs className="text-3xl text-[#DFD5D6] group-hover:text-[#ED1543]" />
            <h2 className="text-lg text-[#FFFFFF]">NestJS</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <SiTypescript className="text-3xl text-[#DFD5D6] group-hover:text-[#2D79C7]" />
            <h2 className="text-lg text-[#FFFFFF]">TypeScript</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <SiJavascript className="text-3xl text-[#DFD5D6] group-hover:text-[#F7E018]" />
            <h2 className="text-lg text-[#FFFFFF]">JavaScript</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <BiLogoPostgresql className="text-3xl text-[#DFD5D6] group-hover:text-[#2F6792]" />
            <h2 className="text-lg text-[#FFFFFF]">SQL</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <TbApi className="text-3xl text-[#DFD5D6] group-hover:text-[#EE6D3F]" />
            <h2 className="text-lg text-[#FFFFFF]">REST APIs</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <FaAws className="text-3xl text-[#DFD5D6] group-hover:text-[#FF9A00]" />
            <h2 className="text-center text-sm text-[#FFFFFF]">
              Amazon Web Services
            </h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <FaGitAlt className="text-3xl text-[#DFD5D6] group-hover:text-[#F05033]" />
            <h2 className="text-lg text-[#FFFFFF]">Git</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <SiPostman className="text-3xl text-[#DFD5D6] group-hover:text-[#EE6D3F]" />
            <h2 className="text-lg text-[#FFFFFF]">Postman</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <FaHtml5 className="text-3xl text-[#DFD5D6] group-hover:text-[#E54C21]" />
            <h2 className="text-lg text-[#FFFFFF]">HTML</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <FaCss3Alt className="text-3xl text-[#DFD5D6] group-hover:text-[#2465F1]" />
            <h2 className="text-lg text-[#FFFFFF]">CSS</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <SiTailwindcss className="text-3xl text-[#DFD5D6] group-hover:text-[#38BDF8]" />
            <h2 className="text-lg text-[#FFFFFF]">Tailwind CSS</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <FaJava className="text-3xl text-[#DFD5D6] group-hover:text-[#5283A2]" />
            <h2 className="text-lg text-[#FFFFFF]">Java</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <SiGooglecloud className="text-3xl text-[#DFD5D6] group-hover:text-[#4285F4]" />
            <h2 className="text-lg text-[#FFFFFF]">GCP</h2>
          </div>
          <div className="group flex flex-col items-center justify-center">
            <VscVscode className="text-3xl text-[#DFD5D6] group-hover:text-[#008AD3]" />
            <h2 className="text-lg text-[#FFFFFF]">VS Code</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
