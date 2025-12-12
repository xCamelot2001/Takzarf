import React, { useEffect } from "react";
import {
  Award,
  CheckCircle2,
  Factory,
  Globe,
  Users,
  Leaf,
  ShieldCheck,
  Trophy,
} from "lucide-react";

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="py-12 md:py-20 overflow-hidden">
        {/* 1. Introduction & Hero */}
        <div className="container mx-auto px-6 mb-24">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-brand-orange font-semibold tracking-wider uppercase mb-4">
                <Factory size={20} />
                <span>Who We Are</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-brand-blue mb-6 leading-tight">
                Engineering Durability Since 1994.
              </h1>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Takzarf Plastic stands at the forefront of the polymer
                manufacturing industry in Iran and the Middle East. Located in
                the heart of Tehran's industrial zone, we bridge the gap between
                advanced engineering and practical utility.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We don't just mold plastic; we shape solutions for supply
                chains, agriculture, and modern homes. Our commitment to{" "}
                <span className="font-bold text-brand-blue">
                  precision manufacturing
                </span>{" "}
                has earned us the trust of major clients across the dairy,
                automotive, and logistics sectors.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-4 border-brand-orange pl-4">
                  <span className="block text-3xl font-bold text-brand-blue">
                    30+
                  </span>
                  <span className="text-sm text-gray-500 font-medium">
                    Years Experience
                  </span>
                </div>
                <div className="border-l-4 border-brand-orange pl-4">
                  <span className="block text-3xl font-bold text-brand-blue">
                    15+
                  </span>
                  <span className="text-sm text-gray-500 font-medium">
                    Export Countries
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
                  alt="Takzarf Factory Production Line"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Background Decorations */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>

        {/* 2. Our Priorities (Values) */}
        <div className="bg-brand-light py-20">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h3 className="text-3xl font-bold text-brand-blue mb-4">
                Our Core Priorities
              </h3>
              <p className="text-gray-600">
                Every product that leaves our factory is a testament to our
                three fundamental pillars.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <ShieldCheck className="w-12 h-12 text-brand-orange" />,
                  title: "Uncompromised Quality",
                  desc: "We adhere to strict ISO 9001:2015 standards. Every crate and container undergoes rigorous stress testing.",
                },
                {
                  icon: <Leaf className="w-12 h-12 text-brand-orange" />,
                  title: "Sustainable Future",
                  desc: "We utilize 100% recyclable HDPE and PP materials, minimizing environmental footprint in industrial packaging.",
                },
                {
                  icon: <Users className="w-12 h-12 text-brand-orange" />,
                  title: "Client-Centric Design",
                  desc: "From custom color-coding for logistics to ergonomic handles, we design with the end-user in mind.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 text-center group"
                >
                  <div className="mb-6 inline-block p-4 rounded-full bg-brand-light group-hover:bg-brand-orange/10 transition-colors">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold text-brand-blue mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Experience, Clients & Awards */}
        <div className="container mx-auto px-6 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Awards & Recognition */}
            <div>
              <div className="flex items-center gap-2 text-brand-orange font-semibold mb-6">
                <Trophy size={20} />
                <span className="uppercase tracking-wider">
                  Awards & Recognition
                </span>
              </div>
              <h3 className="text-3xl font-bold text-brand-blue mb-8">
                Recognized for Excellence
              </h3>

              <div className="space-y-6">
                <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <Award className="w-10 h-10 text-yellow-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-brand-blue text-lg">
                      National Top Exporter (2021-2023)
                    </h4>
                    <p className="text-sm text-gray-600">
                      Awarded by the Ministry of Industry, Mine and Trade for
                      outstanding export performance to neighboring countries.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-10 h-10 text-brand-blue shrink-0" />
                  <div>
                    <h4 className="font-bold text-brand-blue text-lg">
                      ISO 9001:2015 Certified
                    </h4>
                    <p className="text-sm text-gray-600">
                      Certified for Quality Management Systems in design and
                      manufacturing of plastic parts.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <Globe className="w-10 h-10 text-green-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-brand-blue text-lg">
                      Green Manufacturing Badge
                    </h4>
                    <p className="text-sm text-gray-600">
                      Recognized for implementing zero-waste injection molding
                      processes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Clients & Sectors */}
            <div>
              <div className="flex items-center gap-2 text-brand-orange font-semibold mb-6">
                <Users size={20} />
                <span className="uppercase tracking-wider">Who We Serve</span>
              </div>
              <h3 className="text-3xl font-bold text-brand-blue mb-8">
                Trusted by Industry Leaders
              </h3>
              <p className="text-gray-600 mb-8">
                We produce OEM solutions for some of the largest names in the
                region. Our products are the backbone of logistics for:
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  "Dairy & Food Processing",
                  "Automotive Assembly",
                  "Agricultural Harvesting",
                  "Chemical Logistics",
                  "Retail Distribution",
                  "Pharmaceuticals",
                ].map((client, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-brand-orange rounded-full"></div>
                    <span className="font-medium text-brand-blue">
                      {client}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-brand-blue text-white rounded-xl">
                <h4 className="font-bold text-lg mb-2">Located in Tehran</h4>
                <p className="opacity-80 text-sm mb-4">
                  Our 20,000 sqm facility in Industrial Zone 4 is equipped with
                  European injection molding machines ranging from 100 to 2000
                  tons.
                </p>
                <div className="flex items-center gap-2 text-brand-orange font-semibold cursor-pointer hover:text-white transition-colors">
                  <Globe size={16} />
                  <span>View Global Network</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
