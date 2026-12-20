"use client";

import { CardArtwork } from "@/features/shared";
import { useFeaturedPlatform } from "../hooks/useFeaturedPlatform";
import { FeaturedPlatformInfo } from "./FeaturedPlatformInfo";
import { FeaturedPlatformSlideshow } from "./FeaturedPlatformSlideshow";
import { FeaturedPlatformModal } from "./FeaturedPlatformModal";

export function FeaturedPlatform() {
  const {
    isFeaturedModalOpen,
    setIsFeaturedModalOpen,
    currentSlideIndex,
    changeSlide,
    removePhoto,
    featuredData,
  } = useFeaturedPlatform();

  return (
    <>
      <section className="space-y-6">
        <h2 className="font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.1] tracking-[-.035em] font-medium">
          Featured Platform
        </h2>

        <div className="relative isolate overflow-hidden bg-card rounded-[2rem_3.5rem_2rem_2.75rem] border border-primary/20 flex flex-col md:flex-row p-5 sm:p-8 lg:p-12 pt-24 sm:pt-24 md:pt-16 lg:pt-16 gap-6 lg:gap-10 items-center">
          <CardArtwork variant="featured" />
          <FeaturedPlatformInfo
            title={featuredData.title}
            description={featuredData.description}
            link={featuredData.link}
            hasPhotos={featuredData.photos.length > 0}
          />

          {/* Right Mockup (Slideshow covering the whole shape) */}
          {featuredData.photos.length > 0 && <FeaturedPlatformSlideshow
            photos={featuredData.photos}
            currentSlideIndex={currentSlideIndex}
            onOpenModal={() => setIsFeaturedModalOpen(true)}
            onPhotoError={removePhoto}
          />}
        </div>
      </section>

      {/* Featured Platform Modal */}
      {featuredData.photos.length > 0 && <FeaturedPlatformModal
        isOpen={isFeaturedModalOpen}
        onClose={() => setIsFeaturedModalOpen(false)}
        photoUrl={featuredData.photos[currentSlideIndex]}
        hasMultiplePhotos={featuredData.photos.length > 1}
        onNext={() => changeSlide(1)}
        onPrev={() => changeSlide(-1)}
        onPhotoError={removePhoto}
      />}
    </>
  );
}
