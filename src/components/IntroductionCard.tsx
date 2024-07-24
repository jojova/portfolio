import './IntroductionCard.css';

const IntroductionCard = () => {
  return (
    <div className="flex w-full flex-col items-center justify-evenly rounded-xl bg-[#3D4365] p-2 text-center lg:w-[50%] lg:text-left">
      <h2 className="text-center text-2xl font-light text-white lg:text-5xl">
        Hello! 👋
      </h2>
      <h2 className="text-center text-2xl font-light text-white lg:text-5xl">
        I am{' '}
        <span className="font-semibold text-[#DFD5D6]">Joel John Varghese</span>
      </h2>
      <div className="relative flex h-fit w-full items-center justify-center py-8">
        <h2 className="role-text-animation text-center text-2xl font-light text-white lg:text-5xl">
          Full Stack Web Developer
        </h2>
        <h2 className="role-text-animation text-center text-2xl font-light text-white lg:text-5xl">
          Software Engineer
        </h2>
      </div>
    </div>
  );
};

export default IntroductionCard;
