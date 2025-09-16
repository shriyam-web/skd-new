import { HeroSection } from '@/components/home/hero-section';
import { FeaturedProjects } from '@/components/home/featured-projects';
import { SkdNews } from '@/components/home/skd-news';
import { WhyYeida } from '@/components/home/why-yeida';
import { TestimonialsSection } from '@/components/home/testimonials';
import { StatsSection } from '@/components/home/stats-section';
// hehe
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <WhyYeida />
      <FeaturedProjects />
      <StatsSection />
      <SkdNews />
      <TestimonialsSection />
    </div>
  );
}