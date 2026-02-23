import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden hero-gradient py-20 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15),transparent_60%)]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <p className="text-primary-foreground/80 text-sm font-semibold uppercase tracking-widest mb-4 animate-fade-in-up">
            New Season Collection
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Shop Smart.<br />Live Better.
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 max-w-lg animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Discover curated products that blend quality, style, and value — all in one place.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-card text-foreground font-semibold px-8 py-3.5 rounded-lg hover:bg-card/90 transition-colors animate-fade-in-up text-sm"
            style={{ animationDelay: '0.3s' }}
          >
            Shop Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
