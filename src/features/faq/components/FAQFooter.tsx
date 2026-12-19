import Link from "next/link";

export function FAQFooter() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
      <p className="text-lg">Have more questions?</p>
      <Link href="/contact" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-foreground">
        Contact Support
      </Link>
    </div>
  );
}
