import React from 'react';
import Hero from '../components/Hero';
import AboutMe from '../components/AboutMe';
import Experience from '../components/Experience';
import TechStack from '../components/TechStack';
import WorkProcess from '../components/WorkProcess';
import Portfolio from '../components/Portfolio';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutMe />
      <Experience />
      <TechStack />
      <WorkProcess />
      <Portfolio />
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}
