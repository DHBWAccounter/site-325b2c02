"use client";

import { cn } from "@/lib/utils";
import { Heart, ExternalLink } from "lucide-react";

interface Donor {
  name: string;
  url: string | null;
}

interface DonorsSectionProps {
  donors: Donor[];
}

export function DonorsSection({ donors }: DonorsSectionProps) {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <Heart className="h-8 w-8 text-primary fill-primary/20" />
            <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight">
              <span className="text-gradient">Generous Donors</span>
            </h2>
          </div>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            The following individuals donated 1 Bitcoin or more to support our mission
          </p>
        </div>

        {/* Donors Grid */}
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {donors.map((donor, index) => {
              const Card = donor.url ? "a" : "div";
              const cardProps = donor.url
                ? {
                    href: donor.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {};

              return (
                <Card
                  key={donor.name}
                  {...cardProps}
                  className={cn(
                    "group relative flex items-center gap-4 p-6 rounded-2xl transition-all duration-300",
                    "bg-card/50 border border-border/50 backdrop-blur-sm",
                    "hover:bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
                    donor.url && "cursor-pointer hover:scale-[1.02]"
                  )}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Avatar placeholder */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/20">
                    <span className="text-xl font-serif font-bold text-primary">
                      {donor.name.charAt(0)}
                    </span>
                  </div>

                  {/* Name */}
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-lg font-semibold truncate",
                      donor.url ? "text-foreground group-hover:text-primary transition-colors" : "text-foreground"
                    )}>
                      {donor.name}
                    </p>
                  </div>

                  {/* External link indicator */}
                  {donor.url && (
                    <ExternalLink className="flex-shrink-0 h-4 w-4 text-foreground/40 group-hover:text-primary transition-colors" />
                  )}

                  {/* Decorative accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Card>
              );
            })}
          </div>
        </div>

        {/* Decorative element */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center gap-2 text-foreground/30">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-foreground/30" />
            <Heart className="h-4 w-4 fill-primary/10 text-primary/30" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-foreground/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
