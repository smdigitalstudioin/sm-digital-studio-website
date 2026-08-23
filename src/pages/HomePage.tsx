import { Hero } from '../components/home/Hero';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { FeaturedProjects } from '../components/home/FeaturedProjects';
import { StatsCounter } from '../components/home/StatsCounter';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { ProcessTimeline } from '../components/home/ProcessTimeline';
import { EstimatorWidget } from '../components/home/EstimatorWidget';
import { CtaBanner } from '../components/home/CtaBanner';
import { ProjectItem } from '../types';

interface HomePageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function HomePage({ onSelectProject }: HomePageProps) {
  return (
    <div className="space-y-0 bg-white">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Key Metrics & Realistic Performance Metrics */}
      <StatsCounter />

      {/* 3. What We Do - Services Preview */}
      <ServicesPreview />

      {/* 4. Portfolio - Selected Work */}
      <FeaturedProjects onSelectProject={onSelectProject} />

      {/* 5. Why SM DIGITAL STUDIO */}
      <WhyChooseUs />

      {/* 6. Our Workflow - Process Timeline */}
      <ProcessTimeline />

      {/* 7. Interactive Estimator Widget */}
      <EstimatorWidget />

      {/* 8. Bottom Call to Action Banner */}
      <CtaBanner />
    </div>
  );
}
