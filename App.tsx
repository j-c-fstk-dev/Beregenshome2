import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './components/Home';
import EcosystemPage from './components/EcosystemPage';
import Footer from './components/Footer';
import GeminiAssistant from './components/GeminiAssistant';

// Pages
import About from './components/About';
import RegenHubPage from './components/RegenHubPage';
import RegenFund from './components/RegenFund';
import RegenFlix from './components/RegenFlix';
import RegenApp from './components/RegenApp';
import Roadwork from './components/Roadwork';
import TeamPage from './components/TeamPage';
import Roadmap from './components/Roadmap';
import Tech from './components/Tech';
import Community from './components/Community';
import Contact from './components/Contact';
import Support from './components/Support';
import Store from './components/Store';
import Transparency from './components/Transparency';
import Legal from './components/Legal';

// Component to handle scrolling when navigating with state (e.g., from /ecosystem to /#about)
const ScrollHandler = () => {
  const location = useLocation();

  useEffect(() => {
    // 1. Handle state-based scrolling (from Navigation/Button navigate calls)
    if (location.state && (location.state as any).targetId) {
      const targetId = (location.state as any).targetId;
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // Small delay to ensure DOM is rendered
    } 
    // 2. Handle standard scroll to top on route change if no target
    else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollHandler />
      <main className="relative min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ecosystem" element={<EcosystemPage />} />
          
          {/* Modules */}
          <Route path="/regenhub" element={<RegenHubPage />} />
          <Route path="/regenfund" element={<RegenFund />} />
          <Route path="/regenflix" element={<RegenFlix />} />
          <Route path="/regenapp" element={<RegenApp />} />
          
          {/* Foundation & Community */}
          <Route path="/team" element={<TeamPage />} />
          <Route path="/roadwork" element={<Roadwork />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/tech" element={<Tech />} />
          <Route path="/community" element={<Community />} />
          
          {/* Support & Legal */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/support" element={<Support />} />
          <Route path="/store" element={<Store />} />
          <Route path="/transparency" element={<Transparency />} />
          <Route path="/legal" element={<Legal />} />
        </Routes>
        <Footer />
        
        {/* 
          This is an optional AI assistant that uses the Gemini API.
          It requires REACT_APP_API_KEY or similar process.env setup.
          If no API key is present, it will gracefully render nothing.
        */}
        <GeminiAssistant />
      </main>
    </HashRouter>
  );
};

export default App;