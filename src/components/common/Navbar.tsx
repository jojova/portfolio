import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="grid w-full grid-cols-2 grid-rows-2 gap-[2vh] lg:flex lg:w-[21vw] lg:flex-col">
      <div
        onClick={() => navigate('/')}
        className={`flex h-full cursor-pointer items-center justify-center rounded-lg border-2 border-transparent bg-[#3D4365] py-2 text-center text-2xl font-semibold lg:h-[9.25vh] ${location.pathname === '/' ? 'bg-[#76ABAE] text-[#1A2130]' : 'text-white hover:border-[#DFD5D6] hover:text-[#DFD5D6]'}`}
      >
        Home
      </div>
      <div
        onClick={() => navigate('/experience')}
        className={`flex h-full cursor-pointer items-center justify-center rounded-lg border-2 border-transparent bg-[#3D4365] py-2 text-center text-2xl font-semibold lg:h-[9.25vh] ${location.pathname === '/experience' ? 'bg-[#76ABAE] text-[#1A2130]' : 'text-white hover:border-[#DFD5D6] hover:text-[#DFD5D6]'}`}
      >
        Experience
      </div>
      <div
        onClick={() => navigate('/projects')}
        className={`flex h-full cursor-pointer items-center justify-center rounded-lg border-2 border-transparent bg-[#3D4365] py-2 text-center text-2xl font-semibold lg:h-[9.25vh] ${location.pathname === '/projects' ? 'bg-[#76ABAE] text-[#1A2130]' : 'text-white hover:border-[#DFD5D6] hover:text-[#DFD5D6]'}`}
      >
        Projects
      </div>
      <a
        href="https://drive.google.com/file/d/1AIaFpQauBk4FN4r0OLXmCnkkMIvXqku9/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full items-center justify-center rounded-lg border-2 border-transparent bg-[#3D4365] hover:border-[#DFD5D6] lg:h-[9.25vh]"
      >
        <div className="cursor-pointer py-2 text-center text-2xl font-semibold text-white group-hover:text-[#DFD5D6]">
          Resume
        </div>
      </a>
    </div>
  );
};

export default Navbar;
