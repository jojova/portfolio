import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import Sidebar from './components/Sidebar';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import InProgressCard from './components/common/InProgressCard';

const AppContent = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-around gap-y-[2vh] p-4 lg:flex-row">
      {/* Left Half - Sidebar */}
      <Sidebar />

      {/* Right Half - Conditionally Render Components */}
      {location.pathname === '/' && <SkillsSection />}
      {location.pathname === '/experience' && <ExperienceSection />}
      {location.pathname === '/projects' && <InProgressCard text="Projects" />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="flex min-h-screen w-screen items-center justify-center overflow-y-auto bg-[#1A2130]">
        <Routes>
          <Route path="/" element={<AppContent />} />
          <Route path="/experience" element={<AppContent />} />
          <Route path="/projects" element={<AppContent />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
