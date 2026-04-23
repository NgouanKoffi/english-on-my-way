import Topbar from '@/components/Topbar';
import Hero from '@/components/Hero';
import BgWatermark from '@/components/BgWatermark';
import FingerArrow from '@/components/FingerArrow';
import WhatsAppButton from '@/components/WhatsAppButton';
import Owner from '@/components/sections/Owner';
import About from '@/components/sections/About';
import Formations from '@/components/sections/Formations';
import Levels from '@/components/sections/Levels';
import FreeCourses from '@/components/sections/FreeCourses';
import Testimonials from '@/components/sections/Testimonials';
import CallToAction from '@/components/sections/CallToAction';
import Location from '@/components/sections/Location';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Topbar />
      <div className="app" data-theme="dark">
        <BgWatermark />
        <FingerArrow />
        <Hero />
      </div>
      <Owner />
      <About />
      <Formations />
      <Levels />
      <FreeCourses />
      <Testimonials />
      <CallToAction />
      <Location />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
