import { cutoutPaths } from "./cutoutPaths";
import styles from "./CardArtwork.module.css";
import paletteStyles from "./Artwork.module.css";

export function CardArtwork({ variant = "basic" }: { variant?: "basic" | "plus" | "premium" | "featured" | "ecosystem" }) {
  return (
    <div className={`${styles.artwork} ${paletteStyles.palette}`} data-variant={variant} aria-hidden="true">
      <svg className={styles.flower} viewBox="0 0 100 100">
        <path d={cutoutPaths.flower} />
      </svg>
      <svg className={styles.ticket} viewBox="0 0 100 100">
        <path d={cutoutPaths.ticket} fillRule="evenodd" />
      </svg>
      <svg className={styles.star} viewBox="0 0 100 100">
        <path d={cutoutPaths.star} />
      </svg>
    </div>
  );
}
