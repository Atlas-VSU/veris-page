"use client";

import { useCallback, useEffect, useState } from "react";
import { styleTemplates, type EcosystemItem } from "../entities/services.entities";
import { fetchEcosystemCards } from "../services/verisSystemsService";
import { serviceDescription } from "../utils/serviceDescription";
import { photoUrls, serviceUrl } from "../utils/serviceUrls";

export function useServicesOverview() {
  const [ecosystemData, setEcosystemData] = useState<EcosystemItem[]>([]);
  const [failedPhotos, setFailedPhotos] = useState<Set<string>>(() => new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(ecosystemData.length / itemsPerPage) || 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = ecosystemData.slice(startIndex, startIndex + itemsPerPage);

  const markPhotoFailed = useCallback((photo: string) => {
    setFailedPhotos((previous) => (previous.has(photo) ? previous : new Set(previous).add(photo)));
  }, []);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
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
                link: serviceUrl(item.link),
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
    handlePrevPage,
    handleNextPage,
    handlePageClick,
  };
}
