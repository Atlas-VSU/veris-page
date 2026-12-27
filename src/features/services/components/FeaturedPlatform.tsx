"use client";

import { CardArtwork } from "@/features/shared";
import { useFeaturedPlatform } from "../hooks/useFeaturedPlatform";
import { FeaturedPlatformInfo } from "./FeaturedPlatformInfo";
import { FeaturedPlatformModal } from "./FeaturedPlatformModal";
import { FeaturedPlatformSlideshow } from "./FeaturedPlatformSlideshow";

export function FeaturedPlatform() {
  const {
    isLoading,
    error,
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
          {isLoading ? (
            <>
              <div
                aria-hidden="true"
                className="w-full min-w-0 shrink-0 space-y-5 md:w-[40%] xl:w-[35%] motion-safe:animate-pulse"
              >
                <div className="h-10 w-3/4 rounded-lg bg-muted" />
                <div className="space-y-2.5">
                  <div className="h-4 w-full rounded bg-muted" />
                  <div className="h-4 w-11/12 rounded bg-muted" />
                  <div className="h-4 w-4/5 rounded bg-muted" />
                </div>
                <div className="h-12 w-36 rounded-full bg-muted" />
              </div>
              <div
                aria-hidden="true"
                className="w-full min-w-0 md:flex-1 rounded-2xl border border-primary/15 bg-card p-3 sm:p-4 shadow-soft motion-safe:animate-pulse"
              >
                <div className="aspect-video rounded-xl bg-muted/60" />
                <div className="h-10 pt-3" />
              </div>
            </>
          ) : error ? (
            <p role="alert" className="w-full py-8 text-center text-muted-foreground">
              Unable to load featured platform right now. Please try again later.
            </p>
          ) : !featuredData.title ? (
            <p role="status" className="w-full py-8 text-center text-muted-foreground">
              No featured platform available right now.
            </p>
          ) : (
            <>
              <FeaturedPlatformInfo
                title={featuredData.title}
                description={featuredData.description}
                link={featuredData.link}
                hasPhotos={featuredData.photos.length > 0}
              />

              {featuredData.photos.length > 0 && (
                <FeaturedPlatformSlideshow
                  photos={featuredData.photos}
                  currentSlideIndex={currentSlideIndex}
                  onOpenModal={() => setIsFeaturedModalOpen(true)}
                  onPhotoError={removePhoto}
                />
              )}
            </>
          )}
        </div>
      </section>

      <FeaturedPlatformModal
        isOpen={isFeaturedModalOpen}
        onClose={() => setIsFeaturedModalOpen(false)}
        photoUrl={featuredData.photos[currentSlideIndex] ?? ""}
        hasMultiplePhotos={featuredData.photos.length > 1}
        onNext={() => changeSlide(1)}
        onPrev={() => changeSlide(-1)}
        onPhotoError={removePhoto}
      />
    </>
  );
}
