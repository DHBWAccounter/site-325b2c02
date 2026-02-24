"use client";

import { useEffect, useRef, useState } from "react";
import { Bitcoin, Scale, Users } from "lucide-react";

export function Mission() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mission"
      className="relative py-32 overflow-hidden noise-overlay"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />
      
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Mission content */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="space-y-4">
              <span className="inline-block text-primary text-sm font-semibold uppercase tracking-wider">
                Our Mission
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight">
                Empowering the{" "}
                <span className="text-gradient">Bitcoin Revolution</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                We form an active community of enthusiasts with regular events, try to resolve open legal questions, and educate the public by providing a contact point for media inquiries.
              </p>
              <p>
                Bitcoin has the potential not only to revolutionize online payments, but also to give control over their financial transactions and assets back to individuals, and to serve as an asset with exceptionally strong property guarantees.
              </p>
              <p>
                Furthermore, its technology has the potential to serve as a platform for countless other services that can benefit from decentralized consensus and cryptographically secure tracking of property. As an Association, we want to pave the way for Bitcoin to flourish and unfold its full potential.
              </p>
            </div>
          </div>

          {/* Right side - Feature cards */}
          <div className={`grid gap-6 ${isVisible ? 'animate-fade-up animation-delay-400' : 'opacity-0'}`}>
            <div className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold mb-2">Active Community</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    Regular events and meetups across Switzerland bringing together Bitcoin enthusiasts and professionals.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary/20 rounded-xl group-hover:bg-secondary/30 transition-colors">
                  <Scale className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold mb-2">Legal Advocacy</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    Working to resolve open legal questions and establish clear frameworks for Bitcoin adoption.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors">
                  <Bitcoin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold mb-2">Public Education</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    Providing a contact point for media inquiries and educating the public about Bitcoin technology.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
