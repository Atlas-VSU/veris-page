import { DraggableCutouts, HoloCard } from "@/features/shared";
import styles from "./Home.module.css";

import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowRight } from "lucide-react";
import { BookDemoModal } from "./BookDemoModal";

const partners = [
  { name: "USSC", src: "/USSC-LOGO.png" },
  { name: "FC-SSC", src: "/FC-SSC-Logo.png" },
  { name: "CS3", src: "/CS3_LOGO.png" },
];

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.copy}>
          <h1>
            Your Student Org <span>in one place</span>
          </h1>
          <p>
            Track membership, event attendance, and clearance in VERIS. Give
            students a way to check their status without digging through
            spreadsheets or group chats.
          </p>
          <div className={styles.actions}>
            <BookDemoModal
              triggerClassName={styles.action}
              trigger="Avail a service"
            />
            <Link href="/pricing">
              View pricing <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <DraggableCutouts side="left" />
        <DraggableCutouts side="right" />
      </div>
      <div className={styles.partners}>
        <p>Powering Student Organizations</p>
        <ul>
          {partners.map(({ name, src }) => {
            const { props } = getImageProps({ src, alt: name, width: 96, height: 96 });
            return (
              <li key={name}>
                <HoloCard image={props.src} alt={props.alt} preset="bursts" width={96} radius={0} shadow={false} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
