import { SiLinkedin, SiGithub, SiLeetcode } from 'react-icons/si';

const SocialMediaButtons = () => {
  return (
    <div className="flex h-fit w-full items-center justify-around lg:justify-between">
      <a
        href="https://www.linkedin.com/in/joeljohnvarghese1/"
        target="_blank"
        rel="noopener noreferrer"
        className="group box-border rounded-lg border-2 border-transparent bg-[#3D4365] p-2 hover:border-[#DFD5D6]"
      >
        <SiLinkedin className="cursor-pointer text-3xl text-white group-hover:text-[#0A66C2]" />
      </a>
      <a
        href="https://github.com/jojova"
        target="_blank"
        rel="noopener noreferrer"
        className="group box-border rounded-lg border-2 border-transparent bg-[#3D4365] p-2 hover:border-[#DFD5D6]"
      >
        <SiGithub className="cursor-pointer text-3xl text-white group-hover:text-[#010409]" />
      </a>
      <a
        href="https://leetcode.com/j0j0v4/"
        target="_blank"
        rel="noopener noreferrer"
        className="group box-border rounded-lg border-2 border-transparent bg-[#3D4365] p-2 hover:border-[#DFD5D6]"
      >
        <SiLeetcode className="cursor-pointer text-3xl text-white group-hover:text-[#FFA116]" />
      </a>
    </div>
  );
};

export default SocialMediaButtons;
