"use client";

import { ExternalLink } from "lucide-react";
import { Dialog, DialogArtwork, DialogDescription, DialogTitle, OrganicDialog } from "@/features/shared";
import type { EcosystemModalProps } from "../entities/services.entities";
import { serviceUrl } from "../utils/serviceUrls";

export function EcosystemModal({ isOpen, onClose, title, modalDetails }: EcosystemModalProps) {
  const website = serviceUrl(modalDetails.link);
  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <OrganicDialog layout="wide" artwork={<DialogArtwork />}>
        <div className={`grid gap-6 md:gap-10 items-center ${modalDetails.imageNode ? "md:grid-cols-2" : ""}`}>
          <div className="min-w-0 space-y-6">
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription className="[overflow-wrap:anywhere]">
              {modalDetails.fullDescription}
            </DialogDescription>
            {website && <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold"
            >
              Visit Website <ExternalLink className="w-4 h-4" />
            </a>}
          </div>
          {modalDetails.imageNode && <div className="min-w-0 w-full flex items-center justify-center">
            {modalDetails.imageNode}
          </div>}
        </div>
      </OrganicDialog>
    </Dialog>
  );
}
