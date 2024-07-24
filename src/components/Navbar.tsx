import { SiLinkedin, SiGithub, SiLeetcode } from 'react-icons/si';

const Navbar = () => {
  return (
    <div className="flex h-full w-[12.5%] flex-col items-start justify-between">
      <div className="text-md w-full cursor-pointer rounded-lg bg-[#3D4365] py-2 text-center font-semibold text-white">
        Home
      </div>
      <div className="text-md w-full cursor-pointer rounded-lg bg-[#3D4365] py-2 text-center font-semibold text-white">
        Experience
      </div>
      <div className="text-md w-full cursor-pointer rounded-lg bg-[#3D4365] py-2 text-center font-semibold text-white">
        Projects
      </div>
      <div className="flex w-full items-center justify-between">
        <SiLinkedin className="cursor-pointer rounded-lg bg-[#3D4365] p-1 text-3xl text-white" />
        <SiGithub className="cursor-pointer rounded-lg bg-[#3D4365] p-1 text-3xl text-white" />
        <SiLeetcode className="cursor-pointer rounded-lg bg-[#3D4365] p-1 text-3xl text-white" />
      </div>
    </div>
  );
};

export default Navbar;
