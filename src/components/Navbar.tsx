import { SiLinkedin, SiGithub, SiLeetcode } from 'react-icons/si';

const Navbar = () => {
  return (
    <div className="flex flex-col items-start justify-between gap-4 lg:w-[12.5%] lg:items-center">
      <div className="text-md w-full cursor-pointer rounded-lg border-2 border-transparent bg-[#3D4365] py-2 text-center font-semibold text-white hover:border-[#DFD5D6] hover:text-[#DFD5D6]">
        Home
      </div>
      <div className="text-md w-full cursor-pointer rounded-lg border-2 border-transparent bg-[#3D4365] py-2 text-center font-semibold text-white hover:border-[#DFD5D6] hover:text-[#DFD5D6]">
        Experience
      </div>
      <div className="text-md w-full cursor-pointer rounded-lg border-2 border-transparent bg-[#3D4365] py-2 text-center font-semibold text-white hover:border-[#DFD5D6] hover:text-[#DFD5D6]">
        Projects
      </div>
      <a
        href="https://drive.google.com/file/d/1zhlJhC-8fSNFfEAXbXBWP5XGlWDMA4_e/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="group w-full rounded-lg border-2 border-transparent bg-[#3D4365] hover:border-[#DFD5D6]"
      >
        <div className="text-md cursor-pointer py-2 text-center font-semibold text-white group-hover:text-[#DFD5D6]">
          Resume
        </div>
      </a>
      <div className="flex w-full justify-around gap-2 lg:justify-between">
        <a
          href="https://www.linkedin.com/in/joeljohnvarghese1/"
          target="_blank"
          rel="noopener noreferrer"
          className="group box-border rounded-lg border-2 border-transparent bg-[#3D4365] p-2 hover:border-[#DFD5D6]"
        >
          <SiLinkedin className="cursor-pointer text-xl text-white group-hover:text-[#0A66C2]" />
        </a>
        <a
          href="https://github.com/jojova"
          target="_blank"
          rel="noopener noreferrer"
          className="group box-border rounded-lg border-2 border-transparent bg-[#3D4365] p-2 hover:border-[#DFD5D6]"
        >
          <SiGithub className="cursor-pointer text-xl text-white group-hover:text-[#010409]" />
        </a>
        <a
          href="https://leetcode.com/j0j0v4/"
          target="_blank"
          rel="noopener noreferrer"
          className="group box-border rounded-lg border-2 border-transparent bg-[#3D4365] p-2 hover:border-[#DFD5D6]"
        >
          <SiLeetcode className="cursor-pointer text-xl text-white group-hover:text-[#FFA116]" />
        </a>
      </div>
    </div>
  );
};

export default Navbar;
