"use client";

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
      <section className="px-4 py-8 max-w-[1200px] mx-auto font-sans space-y-10 animate-fade-in-up animation-delay-200">
        <h2 className="font-serif text-center text-4xl font-medium text-neutral-900">
          Featured Platform
        </h2>

        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-zinc-200/80 flex flex-col lg:flex-row p-10 lg:p-12 gap-12 items-center">
          {/* Left Content */}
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
