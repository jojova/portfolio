const IntroductionCard = () => {
  return (
    <div className="flex h-full w-[50%] flex-col items-center justify-evenly rounded-xl bg-[#3D4365] p-4">
      <h2 className="text-5xl font-light text-white">Hello! 👋</h2>
      <h2 className="text-5xl font-light text-white">
        I am{' '}
        <span className="font-semibold text-[#DFD5D6]">Joel John Varghese</span>
      </h2>
      <div className="relative flex h-fit w-full items-center justify-center py-8">
        <h2 className="role-text-animation text-5xl font-light text-white">
          Full Stack Web Developer
        </h2>
        <h2 className="role-text-animation text-5xl font-light text-white">
          Software Engineer
        </h2>
      </div>
    </div>
  );
};

export default IntroductionCard;
