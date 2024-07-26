import profilePicture from '../assets/profilePicture.jpeg';
import IntroductionCard from './common/IntroductionCard';
import Navbar from './common/Navbar';
import SocialMediaButtons from './common/SocialMediaButtons';

const Sidebar = () => {
  return (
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
  );
};

export default Sidebar;
