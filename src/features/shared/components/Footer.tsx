import Link from "next/link";
import { HELPDESK_URL_SUBMIT_TICKET } from "../constants";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer
      className={`${styles.footer} relative isolate overflow-hidden border-t pt-16 pb-10 mt-auto`}
      style={{
        backgroundColor: "#FDFCF8",
        color: "#2C2C24",
        borderColor: "#DED8CF",
      }}
    >
      {/* solid backing layer — guarantees text contrast even if blobs render above expected z-index */}
      <div className="absolute inset-0 -z-10" style={{ backgroundColor: "#FDFCF8" }} />

      {/* ambient decorative shapes — clipped tightly so they can't bleed across the whole viewport on narrow screens */}
      <div className="pointer-events-none absolute -top-10 -left-16 w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-accent opacity-25 blur-2xl animate-float -z-10" />
      <div className="pointer-events-none absolute -bottom-16 right-0 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-primary opacity-[0.06] blur-3xl animate-float-delayed -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 sm:grid-rows-2 lg:grid-cols-5 lg:grid-rows-1 gap-8 lg:gap-10">
          <div className="animate-fade-in-up sm:col-start-1 sm:row-start-1 sm:row-span-2 lg:row-span-1 lg:col-start-auto lg:row-start-auto">
            <h3 className="font-serif text-2xl text-[#2C2C24] mb-3 tracking-tight">VERIS</h3>
            <p className="font-sans text-sm leading-relaxed text-[#78786C] max-w-xs">
              <span className={styles.original}>
                Empowering campus tech ecosystems, digital campus tours, and student connectivity.
              </span>
              <span className={styles.summary}>
                Student organization tools and digital campus tours.
              </span>
            </p>
          </div>

          <div className="animate-fade-in-up animation-delay-100 sm:col-start-2 sm:row-start-1 lg:col-start-auto lg:row-start-auto">
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wide text-[#2C2C24] mb-4">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 font-sans text-sm">
              <li>
                <Link
                  href="https://ussc-connect.fc-ssc.online/"
                  className="text-[#78786C] hover:text-secondary transition-colors"
                >
                  USSC Connect
                </Link>
              </li>
              <li>
                <Link
                  href="https://veris-student-portal.fc-ssc.online/"
                  className="text-[#78786C] hover:text-secondary transition-colors"
                >
                  VERIS Student Portal
                </Link>
              </li>
              <li>
                <Link
                  href="https://veris.fc-ssc.online/"
                  className="text-[#78786C] hover:text-secondary transition-colors"
                >
                  VERIS System
                </Link>
              </li>
              <li>
                <Link
                  href="https://ussc-epassport.fc-ssc.online/"
                  className="text-[#78786C] hover:text-secondary transition-colors"
                >
                  VSU E-Passport
                </Link>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-up animation-delay-200 sm:col-start-3 sm:row-start-1 lg:col-start-auto lg:row-start-auto">
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wide text-[#2C2C24] mb-4">
              Organization
            </h4>
            <ul className="space-y-2.5 font-sans text-sm">
              <li>
                <Link href="/about" className="text-[#78786C] hover:text-secondary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#78786C] hover:text-secondary transition-colors">
                  Pricing & Tiers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#78786C] hover:text-secondary transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link
                  href={HELPDESK_URL_SUBMIT_TICKET}
                  className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  Report a Problem
                </Link>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-up animation-delay-300 sm:col-start-2 sm:row-start-2 lg:col-start-auto lg:row-start-auto">
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wide text-[#2C2C24] mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5 font-sans text-sm">
              <li>
                <Link href="/terms" className="text-[#78786C] hover:text-secondary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[#78786C] hover:text-secondary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-up animation-delay-300 sm:col-start-3 sm:row-start-2 lg:col-start-auto lg:row-start-auto">
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wide text-[#2C2C24] mb-4">
              Socials
            </h4>
            <ul className="space-y-2.5 font-sans text-sm">
              <li>
                <Link
                  href="https://www.facebook.com/profile.php?id=61580632527281"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#78786C] hover:text-secondary transition-colors"
                >
                  Facebook
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:veris-dev@vsu.edu.ph"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#78786C] hover:text-secondary transition-colors"
                >
                  Email
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#DED8CF] flex flex-col items-center justify-center gap-3 animate-fade-in-slow text-center">
          <a href="#" className={styles.top}>
            Back to top ↑
          </a>
          <p className="font-sans text-xs text-[#78786C]">
            © {new Date().getFullYear()} VERIS Systems. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
