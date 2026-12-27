"use client";

import { useCallback, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/features/shared";
import { fetchFeaturedPlatform } from "../services/verisSystemsService";
import { serviceDescription } from "../utils/serviceDescription";
import { photoUrls, serviceUrl } from "../utils/serviceUrls";

const defaultFeaturedData = {
  title: "VERIS",
  description: serviceDescription(undefined),
  link: undefined as string | undefined,
  photos: [] as string[],
};

export function useFeaturedPlatform() {
  const [state, setState] = useState({ ...defaultFeaturedData, isModalOpen: false });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { isModalOpen, ...featuredData } = state;
  const photos = featuredData.photos;
  const currentSlideIndex = Math.max(0, photos.indexOf(selectedPhoto ?? ""));

  const setIsFeaturedModalOpen = useCallback((open: boolean) => {
    setState((previous) => ({ ...previous, isModalOpen: open }));
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        setError(false);
        const { data, error: fetchError } = await fetchFeaturedPlatform();

        if (fetchError) {
          console.warn("Could not fetch Featured Platform data from Supabase:", fetchError);
          if (active) setError(true);
          return;
        }
        const item = data?.[0];
        if (!item || !active) return;

        setState((previous) => ({
          ...previous,
          title: item.title || "Untitled Platform",
          description: serviceDescription(item.description),
          link: serviceUrl(item.link),
          photos: photoUrls(item.pictures),
        }));
      } catch (err) {
        console.error("Unexpected error fetching Featured Platform data:", err);
        if (active) setError(true);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    fetchData();
    return () => {
      active = false;
    };
  }, []);

  const changeSlide = useCallback(
    (step: number) => {
      if (photos.length < 2) return;
      setSelectedPhoto((previous) => {
        const index = Math.max(0, photos.indexOf(previous ?? ""));
        return photos[(index + step + photos.length) % photos.length];
      });
    },
    [photos],
  );

  const removePhoto = useCallback((url: string) => {
    setState((previous) => {
      if (!previous.photos.includes(url)) return previous;
      const remaining = previous.photos.filter((photo) => photo !== url);
      return {
        ...previous,
        photos: remaining,
        isModalOpen: remaining.length > 0 ? previous.isModalOpen : false,
      };
    });
  }, []);

  useEffect(() => {
    if (isModalOpen || photos.length < 2 || prefersReducedMotion) return;
    const interval = setInterval(() => changeSlide(1), 4000);
    return () => clearInterval(interval);
  }, [photos.length, isModalOpen, prefersReducedMotion, changeSlide]);

  return {
    isLoading,
    error,
    isFeaturedModalOpen: isModalOpen && photos.length > 0,
    setIsFeaturedModalOpen,
    currentSlideIndex,
    changeSlide,
    removePhoto,
    featuredData,
  };
}
