"use client";

import { useEffect, useRef, useState } from "react";
import { Users, Play, Twitter } from "lucide-react";

const socialLinks = [
  {
    name: "Meetup",
    href: "https://www.meetup.com/Bitcoin-Meetup-Switzerland",
    icon: Users,
    description: "Join our meetups",
  },
  {
    name: "Bitcoin Lectures",
    href: "https://www.youtube.com/channel/UC5nVX9C2vM1dFg0BvatKEOg",
    icon: Play,
    description: "Watch educational content",
  },
  {
    name: "X",
    href: "https://x.com/bitcoin_ch",
    icon: Twitter,
    description: "Follow us on X",
  },
];

export function SocialLinks() {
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
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-12 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="inline-block text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            Connect With Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold">
            Stay in the Loop
          </h2>
        </div>

        {/* Social links */}
        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex items-center gap-4 px-8 py-5 glass rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/10 ${
                isVisible ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                <link.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {link.name}
                </div>
                <div className="text-sm text-foreground/50">
                  {link.description}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
