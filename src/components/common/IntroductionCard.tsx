import './styles/IntroductionCard.css';

const IntroductionCard = () => {
  return (
    <div className="flex h-[30vh] w-[41vw] flex-col items-center justify-evenly rounded-lg bg-[#3D4365] p-2 text-center lg:h-[32vh] lg:w-[10vw]">
      <h2 className="text-center text-3xl font-light text-white lg:text-lg">
        Hello! I am
      </h2>
      <h2 className="text-center text-3xl font-semibold text-[#76ABAE] lg:text-2xl">
        Joel John Varghese
      </h2>
      <div className="relative flex h-fit w-full items-center justify-center py-8">
        <h2 className="role-text-animation text-center text-2xl font-light text-white lg:text-lg">
          Full Stack Web Developer
        </h2>
        <h2 className="role-text-animation text-center text-2xl font-light text-white lg:text-lg">
          Software Engineer
        </h2>
      </div>
    </div>
  );
};

export default IntroductionCard;
