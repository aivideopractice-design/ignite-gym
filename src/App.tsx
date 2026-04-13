import Navbar from '@/src/components/Navbar';
import Hero from '@/src/components/Hero';
import Services from '@/src/components/Services';
import About from '@/src/components/About';
import Membership from '@/src/components/Membership';
import GalleryAndTestimonials from '@/src/components/GalleryAndTestimonials';
import ContactAndFooter from '@/src/components/ContactAndFooter';
import StickyActions from '@/src/components/StickyActions';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-blue selection:text-dark-bg">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Membership />
        <GalleryAndTestimonials />
        <ContactAndFooter />
      </main>
      <StickyActions />
    </div>
  );
}
