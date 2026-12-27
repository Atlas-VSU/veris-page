"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useServicesOverview } from "../hooks/useServicesOverview";
import { EcosystemCard } from "./EcosystemCard";
import { EcosystemCardSkeleton } from "./EcosystemCardSkeleton";
import { FeaturedPlatform } from "./FeaturedPlatform";
import { ServiceImage } from "./ServiceImage";
import { ServicesHeader } from "./ServicesHeader";

export function ServicesOverview() {
  const {
    failedPhotos,
    markPhotoFailed,
    isLoading,
    error,
    currentPage,
    totalPages,
    currentItems,
    resultsHeading,
    handlePageClick,
  } = useServicesOverview();
  const prevDisabled = currentPage <= 1;
  const nextDisabled = currentPage >= totalPages;

  return (
    <div className="w-full pb-16 md:pb-24">
      <ServicesHeader />
      <div className="max-w-6xl w-[92%] mx-auto space-y-12 md:space-y-20">
        <FeaturedPlatform />

        <section className="space-y-6">
          <h2
            ref={resultsHeading}
            tabIndex={-1}
            className="scroll-mt-28 font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.1] tracking-[-.035em] font-medium"
          >
            Ecosystem
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, idx) => (
                <EcosystemCardSkeleton key={idx} />
              ))
            ) : error ? (
              <div className="md:col-span-3 py-12 text-center text-muted-foreground">
                Unable to load ecosystem services right now. Please try again later.
              </div>
            ) : currentItems.length > 0 ? (
              currentItems.map((item, index) => {
                const photo = item.modalDetails.photo;
                return (
                  <EcosystemCard
                    key={`${item.title}-${index}`}
                    title={item.title}
                    description={item.description}
                    organicShapeClass={item.organicShapeClass}
                    hoverColorClass={item.hoverColorClass}
                    modalDetails={{
                      fullDescription: item.description,
                      link: item.modalDetails.link,
                      imageNode:
                        photo && !failedPhotos.has(photo) ? (
                          <ServiceImage
                            src={photo}
                            alt={item.title || "Graphic"}
                            onError={() => markPhotoFailed(photo)}
                            className="relative block w-full aspect-[16/10] max-h-[400px] overflow-hidden rounded-3xl bg-muted"
                          />
                        ) : null,
                    }}
                  />
                );
              })
            ) : (
              <div className="md:col-span-3 py-12 text-center text-muted-foreground">
                No ecosystem cards found.
              </div>
            )}
          </div>
        </section>

        {!isLoading && totalPages > 1 && (
          <section className="flex flex-wrap justify-center items-center gap-3 pt-4 animate-fade-in animation-delay-600">
            <button
              type="button"
              aria-label="Previous ecosystem page"
              onClick={() => handlePageClick(currentPage - 1)}
              disabled={prevDisabled}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                prevDisabled
                  ? "opacity-50 cursor-not-allowed text-muted-foreground bg-muted/50"
                  : "hover:bg-accent text-muted-foreground hover:text-accent-foreground bg-muted"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {Array.from({ length: totalPages }).map((_, index) => {
              const pageNum = index + 1;
              const isActive = currentPage === pageNum;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  aria-label={`Ecosystem page ${pageNum}`}
                  onClick={() => handlePageClick(pageNum)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              aria-label="Next ecosystem page"
              onClick={() => handlePageClick(currentPage + 1)}
              disabled={nextDisabled}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                nextDisabled
                  ? "opacity-50 cursor-not-allowed text-muted-foreground bg-muted/50"
                  : "hover:bg-accent text-muted-foreground hover:text-accent-foreground bg-muted"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
