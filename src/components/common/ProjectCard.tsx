type ProjectCardProps = {
  imageSource: string;
  name: string;
  description: string;
};

const ProjectCard = (props: ProjectCardProps) => {
  return (
    <div className="flex h-fit min-h-[44vh] flex-col items-center justify-center gap-y-2 rounded-lg bg-[#3D4365] p-4 lg:min-h-[66vh] lg:w-[33vw]">
      <img
        src={props.imageSource}
        alt="Project Screenshot"
        className="pointer-events-none rounded-lg"
      />
      <h2 className="self-start text-3xl font-semibold text-[#76ABAE]">
        {props.name}
      </h2>
      <h2 className="text-justify text-lg font-light text-white">
        {props.description}
      </h2>
    </div>
  );
};

export default ProjectCard;
