import type { ReactNode } from "react";

interface EcosystemModalDetails {
  fullDescription: string;
  link?: string;
  imageNode: ReactNode;
}

export interface EcosystemCardProps {
  title: string;
  description: string;
  organicShapeClass: string;
  hoverColorClass: string;
  modalDetails: EcosystemModalDetails;
}

export interface EcosystemModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  modalDetails: EcosystemModalDetails;
}

export interface EcosystemItem {
  title: string;
  description: string;
  organicShapeClass: string;
  hoverColorClass: string;
  modalDetails: {
    link?: string;
    photo: string | null;
  };
}

export interface FeaturedPlatformSlideshowProps {
  photos: string[];
  currentSlideIndex: number;
  onOpenModal: () => void;
  onPhotoError: (url: string) => void;
}

export interface FeaturedPlatformModalProps {
  isOpen: boolean;
  onClose: () => void;
  photoUrl: string;
  onNext: () => void;
  onPrev: () => void;
  hasMultiplePhotos: boolean;
  onPhotoError: (url: string) => void;
}

export interface FeaturedPlatformInfoProps {
  title: string;
  description: string;
  link?: string;
  hasPhotos?: boolean;
}

export const styleTemplates = [
  {
    organicShapeClass: "organic-card-4",
    hoverColorClass: "group-hover:text-primary",
  },
  {
    organicShapeClass: "organic-card-5",
    hoverColorClass: "group-hover:text-secondary",
  },
  {
    organicShapeClass: "organic-card-6",
    hoverColorClass: "group-hover:text-primary",
  },
] as const;
