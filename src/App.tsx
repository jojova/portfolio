import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen w-screen items-center justify-center overflow-y-auto bg-[#1A2130]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<HomePage />} />
          <Route path="/projects" element={<HomePage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
