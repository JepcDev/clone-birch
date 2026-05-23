import Header from './components/sections/Header';
import Hero from './components/sections/Hero';
import ReturnPolicy from './components/sections/ReturnPolicy';
import HowItWorks from './components/sections/HowItWorks';
import Warranty from './components/sections/Warranty';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import ChatSection from './components/sections/ChatSection';
import Footer from './components/sections/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ReturnPolicy />
      <HowItWorks />
      <Warranty />
      <Testimonials />
      <FAQ />
      <ChatSection />
      <Footer />
    </main>
  );
}