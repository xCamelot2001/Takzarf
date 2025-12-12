import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-brand-blue"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
          alt="Industrial Plastic Production"
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/90 to-brand-blue/40" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-block bg-brand-orange/10 backdrop-blur-sm border border-brand-orange/20 rounded-full px-4 py-1 mb-6">
            <span className="text-brand-orange text-sm font-semibold tracking-wide uppercase">
              ISO 9001 Certified Manufacturing
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Shaping the Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-orange-300">
              Plastic Solutions
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
            From heavy-duty industrial crates to precision-molded household
            containers. Takzarf Plastic delivers durability, innovation, and
            quality in every mold.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="group bg-brand-orange text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all hover:bg-white hover:text-brand-orange shadow-lg shadow-brand-orange/20"
            >
              Explore Products
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-lg font-bold text-lg border border-white/30 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
