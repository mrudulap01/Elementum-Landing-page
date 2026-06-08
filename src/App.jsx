import React, { useEffect } from 'react';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import MiddleSectionWrapper from './components/MiddleSectionWrapper/MiddleSectionWrapper';
import ContentSection from './components/ContentSection/ContentSection';
import Services from './components/Services/Services';
import Testimonials from './components/Testimonials/Testimonials';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';
import ScrollLine from './components/ScrollLine/ScrollLine';

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div>
      <CustomCursor />
      <Navbar />
      <main style={{ position: 'relative' }}>
        <ScrollLine />
        {/* Soft Glows for Atmosphere */}
        <div className="glow-pink" aria-hidden="true" />
        <div className="glow-lavender" aria-hidden="true" />
        <div className="glow-mint" aria-hidden="true" />

        <Hero />
        <MiddleSectionWrapper>
          <ContentSection 
            variant={1}
            heading={
              <>
                <span className="underlineYellow">Tomorrow</span> should<br />
                be better than <span className="highlightGreen">today</span>
              </>
            }
          />
          <ContentSection 
            variant={2}
            heading={
              <>
                <span className="highlightGreen">See</span> how we can<br />
                help you <span className="underlineYellow">progress</span>
              </>
            }
            description="We are a team of fearless insights and action that allows change to happen."
            linkText="Read more"
            imageSrc="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            reverse={true}
          />
          <Services />
        </MiddleSectionWrapper>

        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default App;
