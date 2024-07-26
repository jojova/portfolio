import profilePicture from '../assets/profilePicture.jpeg';
import IntroductionCard from '../components/IntroductionCard';
import Navbar from '../components/Navbar';
import SocialMediaButtons from '../components/SocialMediaButtons';
import SkillsCard from '../components/SkillsCard';
import { useLocation } from 'react-router-dom';
import InProgressCard from '../components/InProgressCard';

const HomePage = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-around gap-y-[2vh] p-4 lg:flex-row">
      {/* Left Half - Introduction and Navbar */}
      <div className="flex h-full w-full flex-col items-center justify-between gap-y-[2vh] lg:h-[92vh] lg:w-[21vw]">
        {/* Image and Introduction */}
        <div className="flex h-fit w-full items-center justify-between gap-x-[1vw]">
          <img
            src={profilePicture}
            alt="Profile Picture"
            className="pointer-events-none h-[30vh] w-[41vw] rounded-lg object-cover lg:h-[32vh] lg:w-[10vw]"
          />

          <IntroductionCard />
        </div>

        <SocialMediaButtons />

        <Navbar />
      </div>

      {/* Right Half - Conditionally Render Components */}
      {location.pathname === '/' ? (
        <SkillsCard />
      ) : location.pathname === '/experience' ? (
        <InProgressCard text="Experience" />
      ) : location.pathname === '/projects' ? (
        <InProgressCard text="Projects" />
      ) : (
        ''
      )}
    </div>
  );
};

export default HomePage;
