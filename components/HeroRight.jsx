import FormCard from '@/components/FormCard';
import Badge from '@/components/Badge';

export default function HeroRight() {
  return (
    <div className="hero-right">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-girl" src="/images/girl.png" alt="" />
      <FormCard />
      <Badge />
    </div>
  );
}
