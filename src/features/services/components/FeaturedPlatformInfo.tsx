"use client";

import { ArrowRight } from "lucide-react";
import type { FeaturedPlatformInfoProps } from "../entities/services.entities";
import { serviceUrl } from "../utils/serviceUrls";

export function FeaturedPlatformInfo({ title, description, link, hasPhotos = true }: FeaturedPlatformInfoProps) {
  const website = serviceUrl(link);
  return (
    <div className={`w-full min-w-0 shrink-0 space-y-5 ${hasPhotos ? "md:w-[40%] xl:w-[35%]" : ""}`}>

      
      <h3 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-.04em] [overflow-wrap:anywhere]">
        {title}
      </h3>
      
      <p className="text-foreground leading-relaxed text-base lg:text-lg [overflow-wrap:anywhere]">
        {description}
      </p>
      
      {website && <a href={website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-foreground transition-colors font-semibold text-base">
        Explore <ArrowRight className="w-4 h-4" />
      </a>}
    </div>
  );
}
