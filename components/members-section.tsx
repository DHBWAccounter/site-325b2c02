"use client";

import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface Member {
  name: string;
  logo: string;
  url: string | null;
}

interface MembersSectionProps {
  members: Member[];
  variant?: "default" | "compact" | "featured";
  className?: string;
}

export function MembersSection({ members, variant = "default", className }: MembersSectionProps) {
  const gridCols = {
    default: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
    compact: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    featured: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  };

  const cardSize = {
    default: "h-40",
    compact: "h-32",
    featured: "h-48",
  };

  return (
    <div className={cn("max-w-7xl mx-auto px-6 lg:px-8", className)}>
      <div className={cn("grid gap-6", gridCols[variant])}>
        {members.map((member, index) => {
          const Card = member.url ? "a" : "div";
          const cardProps = member.url
            ? {
                href: member.url,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {};

          return (
            <Card
              key={member.name}
              {...cardProps}
              className={cn(
                "group relative flex items-center justify-center p-6 rounded-2xl transition-all duration-300",
                "bg-card/50 border border-border/50 backdrop-blur-sm",
                "hover:bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
                member.url && "cursor-pointer hover:scale-[1.02]",
                cardSize[variant]
              )}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Logo */}
              <div className="relative w-full h-full flex items-center justify-center p-4">
                <img
                  src={member.logo}
                  alt={member.name}
                  className="max-w-full max-h-full object-contain filter brightness-100 contrast-100 group-hover:brightness-110 transition-all duration-300"
                />
              </div>

              {/* Hover overlay */}
              {member.url && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}

              {/* External link indicator */}
              {member.url && (
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink className="h-4 w-4 text-primary" />
                </div>
              )}

              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
                <div className="absolute top-0 right-0 w-8 h-px bg-gradient-to-l from-primary/50 to-transparent" />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
