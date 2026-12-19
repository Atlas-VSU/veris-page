import { CardArtwork, CompactIntro } from "@/features/shared";

export function Hero() {
  return (
    <>
      <CompactIntro title={<>About <span>VERIS</span></>}>
        Empowering university ecosystems through digital transformation. We
        provide student organizations with the infrastructure to eliminate
        friction and deliver student-centered services.
      </CompactIntro>

      <section aria-label="Our mission and vision" className="mx-auto grid w-[92%] max-w-6xl gap-4 sm:gap-6 md:grid-cols-2">
        <article className="relative isolate overflow-hidden rounded-[24px_40px_24px_32px] border border-border bg-card px-6 pb-8 pt-20 shadow-soft sm:px-10 sm:pb-10">
          <CardArtwork variant="basic" />
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Our Mission
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-foreground sm:text-lg">
            To provide student organizations with intuitive digital infrastructure
            that eliminates bureaucratic friction, transforming workflows into fast,
            transparent, and accessible services for every student.
          </p>
        </article>
        <article className="relative isolate overflow-hidden rounded-[24px_40px_24px_32px] border border-border bg-card px-6 pb-8 pt-20 shadow-soft sm:px-10 sm:pb-10">
          <CardArtwork variant="plus" />
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Our Vision
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-foreground sm:text-lg">
            To pioneer the digital transformation of university ecosystems by
            transforming student organization operations into student-centered
            campus services through innovative digital solutions.
          </p>
        </article>
      </section>
    </>
  );
}
