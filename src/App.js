import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Contact from './components/Contact';
import Cursor from './components/Cursor';
import Loader from './components/Loader';

const AppContainer = styled.div`
  position: relative;
  overflow-x: hidden;
`;

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AppContainer>
      <AnimatePresence>
        {isLoading && <Loader key="loader" />}
      </AnimatePresence>
      
      {!isLoading && (
        <>
          <Cursor />
          <Navbar />
          <Hero />
          <About />
          <Portfolio />
          <Services />
          <Contact />
        </>
      )}
    </AppContainer>
  );
}

export default App;