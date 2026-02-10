import { HashRouter, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './components/landing/LandingPage';
import DashboardPage from './components/dashboard/DashboardPage';
import ModulePage from './components/module/ModulePage';
import CompletionPage from './components/completion/CompletionPage';

function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/module/:id" element={<ModulePage />} />
          <Route path="/completion" element={<CompletionPage />} />
        </Routes>
        <Footer />
      </HashRouter>
    </ProgressProvider>
  );
}

export default App;
