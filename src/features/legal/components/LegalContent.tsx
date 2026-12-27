import { CompactIntro, LandingPage } from "@/features/shared";
import type { LegalContentProps, LegalSection } from "../entities/legal.entities";
import styles from "./LegalContent.module.css";

type BodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

function parseSectionBody(body: string): BodyBlock[] {
  const blocks: BodyBlock[] = [];
  for (const line of body.split("\n")) {
    if (line.startsWith("• ")) {
      const text = line.slice(2);
      const last = blocks[blocks.length - 1];
      if (last?.type === "list") {
        last.items.push(text);
      } else {
        blocks.push({ type: "list", items: [text] });
      }
    } else {
      blocks.push({ type: "paragraph", text: line });
    }
  }
  return blocks;
}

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
  const blocks = parseSectionBody(body);

  return (
    <div className={styles.sectionBody}>
      {blocks.map((block, blockIndex) =>
        block.type === "list" ? (
          <ul key={blockIndex}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={blockIndex}>{block.text}</p>
        ),
      )}
    </div>
  );
}

export function LegalContent({
  title,
  emphasis,
  effectiveDate,
  sections,
  notice,
}: LegalContentProps) {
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
