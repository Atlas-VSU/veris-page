"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { styleTemplates, type EcosystemItem } from "../entities/services.entities";
import { fetchEcosystemCards, systemWebsite } from "../services/verisSystemsService";
import { serviceDescription } from "../utils/serviceDescription";
import { photoUrls } from "../utils/serviceUrls";

export function useServicesOverview() {
  const [ecosystemData, setEcosystemData] = useState<EcosystemItem[]>([]);
  const [failedPhotos, setFailedPhotos] = useState<Set<string>>(() => new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(ecosystemData.length / itemsPerPage) || 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = ecosystemData.slice(startIndex, startIndex + itemsPerPage);

  const markPhotoFailed = useCallback((photo: string) => {
    setFailedPhotos((previous) => (previous.has(photo) ? previous : new Set(previous).add(photo)));
  }, []);

  const handlePageClick = (page: number) => {
    if (page === currentPage || page < 1 || page > totalPages) return;
    setCurrentPage(page);
    resultsHeading.current?.focus({ preventScroll: true });
    resultsHeading.current?.scrollIntoView({ block: "start" });
  };

  useEffect(() => {
    let active = true;

    async function fetchCards() {
      try {
        setIsLoading(true);
        setError(false);

        const { data, error: fetchError } = await fetchEcosystemCards();
        if (!active) return;

        if (fetchError) {
          console.warn("Could not fetch from Supabase:", fetchError);
          setEcosystemData([]);
          setError(true);
          return;
        }

        if (data) {
          const formattedData = data.map((item, index) => {
            const template = styleTemplates[index % styleTemplates.length];
            return {
              title: item.title || "Untitled",
              description: serviceDescription(item.description),
              organicShapeClass: template.organicShapeClass,
              hoverColorClass: template.hoverColorClass,
              modalDetails: {
                link: systemWebsite(item.link),
                photo: photoUrls(item.pictures)[0] ?? null,
              },
            };
          });
          setEcosystemData(formattedData);
        }
      } catch (err) {
        if (active) {
          console.error("Unexpected error in fetchCards:", err);
          setEcosystemData([]);
          setError(true);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    fetchCards();
    return () => {
      active = false;
    };
  }, []);

  return {
    ecosystemData,
    failedPhotos,
    markPhotoFailed,
    isLoading,
    error,
    currentPage,
    totalPages,
    currentItems,
    resultsHeading,
    handlePageClick,
  };
}
