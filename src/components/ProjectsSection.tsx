import ProjectCard from './common/ProjectCard';
import WPI from '../assets/WPI.jpeg';
import Bootstrap from '../assets/Bootstrap.png';
import MSMErise from '../assets/MSMErise.png';
import ExpenseTracker from '../assets/ExpenseTracker.png';

const ProjectsSection = () => {
  return (
    <div className="custom-scrollbar flex h-full w-full flex-col items-start justify-center gap-y-4 overflow-y-auto rounded-xl lg:grid lg:h-[92vh] lg:w-[71vw] lg:grid-cols-2 lg:grid-rows-2 lg:gap-y-[18rem]">
      <ProjectCard
        imageSource={WPI}
        name="Web Page Insights"
        description="A web application that summarizes webpages, captions images, analyses CSV files and transcribes videos for you."
      />
      <ProjectCard
        imageSource={Bootstrap}
        name="Bootstrap"
        description="A web application that helps organizations manage their assets, documents and maintenance tasks across locations."
      />
      <ProjectCard
        imageSource={MSMErise}
        name="MSMErise"
        description="A web application that helps MSMEs and investors crowdfund/invest in projects, track portfolios, manage and trade/lend their assets."
      />
      <ProjectCard
        imageSource={ExpenseTracker}
        name="Expense Tracker"
        description="A web application that I personally use to keep track of my day-to-day expenses and analyse them."
      />
    </div>
  );
};

export default ProjectsSection;
