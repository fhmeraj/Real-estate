import { useEffect } from 'react';

import NavBar from './component/NavBar';
import About from './component/About';
import Service from './component/Service';
import Feature from './component/Feature';
import Specialized from './component/Specialized';
import Hero from './component/Hero';
import WhyDss from './component/WhyDss';
import HowWeWork from './component/HowWeWork';
import Testimonials from './component/Testimonials';
import Articles from './component/Articles';
import Partners from './component/Partners';
import Footer from './component/Footer';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('fade-in-visible');
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-700">
      <NavBar/>

      <main className="relative">
        <Hero/>

        {/* Our Story Section */}
        <About/>

        {/* Services Section */}
        <Service/>

        {/* Specialized Execution Services Section */}
        <Specialized/>

        {/* Featured Projects Section */}
        <Feature/>

        {/* Why Choose Us Section */}
        <WhyDss/>

        {/* How We Work Section */}
        <HowWeWork/>

        {/* Testimonials Section */}
        <Testimonials/>

        {/* Articles Section */}
        <Articles/>

        {/* Partners Section */}
        <Partners/>

        <Footer/>

      </main>
    </div>
  )
}

export default App
