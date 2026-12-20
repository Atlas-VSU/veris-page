import { CompactIntro, LandingPage } from "@/features/shared";
import styles from "./LegalContent.module.css";

type LegalSection = { title: string; body: string };

type LegalContentProps = {
  title: string;
  emphasis: string;
  effectiveDate: string;
  sections: readonly LegalSection[];
  notice: string;
};

function ContentsList({ sections }: { sections: readonly LegalSection[] }) {
  return (
    <ul className={styles.contentsList}>
      {sections.map(({ title }, index) => (
        <li key={title}>
          <a href={`#section-${index + 1}`}>{title}</a>
        </li>
      ))}
    </ul>
  );
}

function SectionBody({ body }: { body: string }) {
  const lines = body.split("\n");
  const paragraphs = lines.filter((line) => !line.startsWith("• "));
  const bullets = lines.filter((line) => line.startsWith("• "));

  return (
    <div className={styles.sectionBody}>
      {paragraphs.map((line) => <p key={line}>{line}</p>)}
      {bullets.length > 0 && (
        <ul>
          {bullets.map((line) => <li key={line}>{line.slice(2)}</li>)}
        </ul>
      )}
    </div>
  );
}

export function LegalContent({ title, emphasis, effectiveDate, sections, notice }: LegalContentProps) {
  return (
    <LandingPage>
      <CompactIntro title={<>{title} <span>{emphasis}</span></>}>
        Effective Date: {effectiveDate}
      </CompactIntro>

      <div className={styles.layout}>
        <nav aria-label="On this page" className={styles.desktopContents}>
          <p className={styles.contentsTitle}>On this page</p>
          <ContentsList sections={sections} />
        </nav>
        <details className={styles.mobileContents}>
          <summary className={styles.contentsTitle}>On this page</summary>
          <nav aria-label="On this page">
            <ContentsList sections={sections} />
          </nav>
        </details>

        <article className={`${styles.paper} shadow-soft`} aria-label={`${title} ${emphasis}`}>
          {sections.map(({ title, body }, index) => (
            <section key={title} id={`section-${index + 1}`} className={styles.section}>
              <h2>{title}</h2>
              <SectionBody body={body} />
            </section>
          ))}
          <p className={styles.notice}>{notice}</p>
        </article>
      </div>
    </LandingPage>
  );
}
