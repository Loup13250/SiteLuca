import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Portfolio from './components/Portfolio/Portfolio';
import About from './components/About/About';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './index.scss';
function App() {
  return (
	<>
	  <Header />
	  <Hero />
	  <Services />
	  <Portfolio />
	  <About />
	  <Testimonials />
	  <Contact />
	  <Footer />
	</>
  );
}
export default App;