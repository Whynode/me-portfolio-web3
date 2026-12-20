import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Blog from './pages/Blog';
import Navbar, { LanguageContext } from './components/Navbar';

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed inset-0 z-[200] bg-bg-primary flex items-center justify-center"
    >
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="text-2xl font-semibold text-text-primary tracking-tight"
      >
        Arya Suhendra
      </motion.span>
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const page = (el: React.ReactNode) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {el}
    </motion.div>
  );

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={page(<Home />)} />
        <Route path="/project/:id" element={page(<ProjectDetail />)} />
        <Route path="/blog" element={page(<Blog />)} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [lang, setLang] = useState('id');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <Router>
        <AnimatePresence>{isLoading && <Loader />}</AnimatePresence>
        <div className="min-h-screen relative overflow-x-clip">
          <Navbar />
          <main className="rails">
            <AnimatedRoutes />
          </main>
        </div>
      </Router>
    </LanguageContext.Provider>
  );
}
