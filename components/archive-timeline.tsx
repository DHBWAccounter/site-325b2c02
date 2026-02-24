"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, ChevronDown, ChevronUp, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Article {
  date: string;
  title: string;
  href: string;
}

interface ArchiveMonth {
  month: string;
  articles: Article[];
}

interface ArchiveTimelineProps {
  archiveData: ArchiveMonth[];
}

export function ArchiveTimeline({ archiveData }: ArchiveTimelineProps) {
  const [expandedMonths, setExpandedMonths] = useState<Set<string>>(
    new Set(archiveData.slice(0, 6).map((m) => m.month))
  );

  const toggleMonth = (month: string) => {
    setExpandedMonths((prev) => {
      const next = new Set(prev);
      if (next.has(month)) {
        next.delete(month);
      } else {
        next.add(month);
      }
      return next;
    });
  };

  const expandAll = () => {
    setExpandedMonths(new Set(archiveData.map((m) => m.month)));
  };

  const collapseAll = () => {
    setExpandedMonths(new Set());
  };

  // Group by year for year markers
  const yearGroups = archiveData.reduce((acc, month) => {
    const year = month.month.split(" ")[1];
    if (!acc[year]) acc[year] = [];
    acc[year].push(month);
    return acc;
  }, {} as Record<string, ArchiveMonth[]>);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Controls */}
        <div className="flex items-center justify-between mb-12 pb-6 border-b border-border">
          <div className="flex items-center gap-3 text-foreground/60">
            <Calendar className="h-5 w-5" />
            <span className="text-sm font-medium">
              {archiveData.length} months • {archiveData.reduce((acc, m) => acc + m.articles.length, 0)} articles
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={expandAll}
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />

          {/* Year groups */}
          {Object.entries(yearGroups).map(([year, months], yearIndex) => (
            <div key={year} className="relative mb-16 last:mb-0">
              {/* Year marker */}
              <div
                className="relative flex items-center gap-4 mb-8 pl-12 md:pl-20"
                style={{ animationDelay: `${yearIndex * 100}ms` }}
              >
                <div className="absolute left-0 md:left-4 flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 border-2 border-primary">
                  <span className="text-xs font-bold text-primary">{year.slice(2)}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
                  {year}
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
              </div>

              {/* Months */}
              {months.map((monthData, monthIndex) => {
                const isExpanded = expandedMonths.has(monthData.month);
                return (
                  <div
                    key={monthData.month}
                    className="relative mb-4"
                    style={{ animationDelay: `${(yearIndex * 100) + (monthIndex * 50)}ms` }}
                  >
                    {/* Month header */}
                    <button
                      onClick={() => toggleMonth(monthData.month)}
                      className="w-full group flex items-center gap-4 pl-12 md:pl-20 py-4 hover:bg-card/50 rounded-lg transition-colors"
                    >
                      {/* Month dot */}
                      <div className="absolute left-2 md:left-6 w-4 h-4 rounded-full bg-card border-2 border-primary/50 group-hover:border-primary group-hover:bg-primary/20 transition-all" />

                      {/* Month name */}
                      <div className="flex-1 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                            {monthData.month}
                          </h3>
                          <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                            {monthData.articles.length} {monthData.articles.length === 1 ? "article" : "articles"}
                          </span>
                        </div>
                        <div className="text-foreground/40 group-hover:text-primary transition-colors">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </div>
                      </div>
                    </button>

                    {/* Articles */}
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-300",
                        isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                      )}
                    >
                      <div className="pl-12 md:pl-20 pr-4 pb-4 space-y-3">
                        {monthData.articles.map((article, articleIndex) => (
                          <Link
                            key={articleIndex}
                            href={article.href}
                            className="group block p-4 bg-card/30 hover:bg-card border border-border/50 hover:border-primary/30 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/5"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                              <div className="flex items-center gap-2 text-sm text-foreground/50 min-w-[140px]">
                                <Clock className="h-3.5 w-3.5" />
                                <span>{article.date}</span>
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                                  {article.title}
                                </h4>
                              </div>
                              <div className="text-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all">
                                <ArrowRight className="h-4 w-4" />
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
