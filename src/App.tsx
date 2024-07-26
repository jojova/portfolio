import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen w-screen items-center justify-center overflow-y-auto bg-[#1A2130]">
        <Routes>
          {/* <div className="flex min-h-screen w-full flex-col items-center justify-around gap-y-[2vh] p-4 lg:flex-row"> */}
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<HomePage />} />
          <Route path="/projects" element={<HomePage />} />
          {/* </div> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
