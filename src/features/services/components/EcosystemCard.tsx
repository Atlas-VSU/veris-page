"use client";

import React, { useState } from 'react';
import { ArrowRight } from "lucide-react";
import { CardArtwork } from "@/features/shared";
import { EcosystemModal } from './EcosystemModal';
import { EcosystemCardProps } from '../types';

export function EcosystemCard({
  title,
  description,
  organicShapeClass,
  hoverColorClass,
  modalDetails
}: EcosystemCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div 
        className={`relative isolate overflow-hidden bg-card ${organicShapeClass} p-6 lg:p-8 pt-16 lg:pt-16 border border-border flex flex-col gap-4 group hover:shadow-soft transition-shadow cursor-pointer`}
      >

        <CardArtwork variant="ecosystem" />
        <h3 className="font-serif text-2xl lg:text-[1.75rem] font-bold leading-tight [overflow-wrap:anywhere]">{title}</h3>
        <p className="text-foreground text-base leading-relaxed flex-1 [overflow-wrap:anywhere]">
          {description}
        </p>
        <button type="button" aria-label={`View ${title}`} aria-haspopup="dialog"
          onClick={(event) => {
            event.currentTarget.focus();
            setIsModalOpen(true);
          }}
          className={`inline-flex items-center gap-2 text-primary text-base font-semibold ${hoverColorClass} transition-colors after:absolute after:inset-0 after:rounded-[inherit]`}>
          View <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <EcosystemModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={title}
        modalDetails={modalDetails}
      />
    </>
  );
}
