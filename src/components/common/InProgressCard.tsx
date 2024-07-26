import workInProgress from '../../assets/workInProgress.png';

type InProgressCardProps = {
  text: string;
};

const InProgressCard = (props: InProgressCardProps) => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-[#3D4365] p-4 lg:h-[92vh] lg:w-[71vw]">
      <img
        src={workInProgress}
        alt="Work in Progress"
        className="pointer-events-none w-[25%]"
      />
      <h2 className="text-center text-3xl font-light text-white">
        I can assure you Joel is working on the {props.text} section
      </h2>
    </div>
  );
};

export default InProgressCard;
