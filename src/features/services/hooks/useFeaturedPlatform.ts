"use client";

import { useCallback, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/config";
import { serviceUrl, photoUrls } from "../utils/serviceUrls";
import { serviceDescription } from "../utils/serviceDescription";

const defaultFeaturedData = {
  title: "VERIS",
  description: serviceDescription(undefined),
  link: undefined as string | undefined,
  photos: [] as string[],
};

export function useFeaturedPlatform() {
  const [isFeaturedModalOpen, setIsFeaturedModalOpen] = useState(false);
  const [featuredData, setFeaturedData] = useState(defaultFeaturedData);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const photos = featuredData.photos;
  const currentSlideIndex = Math.max(0, photos.indexOf(selectedPhoto ?? ""));

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const { data, error } = await supabase
          .from("veris_systems")
          .select("title, link, pictures, description")
          .eq("is_feature", true)
          .limit(1);

        if (error) {
          console.warn("Could not fetch Featured Platform data from Supabase:", error);
          return;
        }
        const item = data?.[0];
        if (!item || !active) return;

        setFeaturedData({
          title: item.title || "Untitled Platform",
          description: serviceDescription(item.description),
          link: serviceUrl(item.link),
          photos: photoUrls(item.pictures),
        });
      } catch (error) {
        console.error("Unexpected error fetching Featured Platform data:", error);
      }
    }

    fetchData();
    return () => { active = false; };
  }, []);

  const changeSlide = useCallback((step: number) => {
    if (photos.length < 2) return;
    setSelectedPhoto((previous) => {
      const index = Math.max(0, photos.indexOf(previous ?? ""));
      return photos[(index + step + photos.length) % photos.length];
    });
  }, [photos]);

  function removePhoto(url: string) {
    setFeaturedData((previous) => previous.photos.includes(url) ? {
      ...previous,
      photos: previous.photos.filter((photo) => photo !== url),
    } : previous);
  }

  useEffect(() => {
    if (isFeaturedModalOpen || photos.length < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval: ReturnType<typeof setInterval> | undefined;
    function syncMotion() {
      clearInterval(interval);
      if (!motion.matches) interval = setInterval(() => changeSlide(1), 4000);
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      clearInterval(interval);
    };
  }, [photos.length, isFeaturedModalOpen, changeSlide]);

  return {
    isFeaturedModalOpen: isFeaturedModalOpen && photos.length > 0,
    setIsFeaturedModalOpen,
    currentSlideIndex,
    changeSlide,
    removePhoto,
    featuredData,
  };
}
