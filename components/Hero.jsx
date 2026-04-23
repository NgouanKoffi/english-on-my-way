import Ribbon from '@/components/Ribbon';
import HeroLeft from '@/components/HeroLeft';
import HeroRight from '@/components/HeroRight';

export default function Hero() {
  return (
    <main className="hero">
      <div className="hero-ribbons" aria-hidden="true">
        <Ribbon variant="1" textKey="ribbonBac" />
        <Ribbon variant="2" textKey="ribbonAdults" />
      </div>
      <Ribbon variant="3" ticker />
      <HeroLeft />
      <HeroRight />
      <i className="fa-solid fa-arrow-turn-down curly-arrow" aria-hidden="true"></i>
    </main>
  );
}
