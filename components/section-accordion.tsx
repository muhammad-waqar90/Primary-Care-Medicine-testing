import DOMPurify from 'dompurify';
import styles from './section-accordion.module.css';

interface SectionAccordionProps {
  id: string;
  title: string;
  content: string;
  isExpanded: boolean;
  onToggle: () => void;
}

function sanitiseHtml(html: string): string {
  if (typeof window === 'undefined') return html;
  return DOMPurify.sanitize(html, {
    ADD_TAGS: ['iframe'],
    ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling', 'target', 'loading'],
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto):|[^a-z]|[a-z+.-]+(?:[^a-z+.\-:]|$))/i,
  });
}

export function SectionAccordion({
  id,
  title,
  content,
  isExpanded,
  onToggle,
}: SectionAccordionProps) {
  return (
    <div id={id} role="region" className={styles.section}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`${id}-content`}
        className={`flex items-center justify-between w-full text-left ${styles.trigger}`}
      >
        <span className={styles.triggerTitle}>{title}</span>
        <span className={styles.triggerIcon}>{isExpanded ? '−' : '+'}</span>
      </button>

      {isExpanded && (
        <div
          id={`${id}-content`}
          role="region"
          aria-labelledby={`${id}-trigger`}
          className={`article-content ${styles.content}`}
          dangerouslySetInnerHTML={{ __html: sanitiseHtml(content) }}
        />
      )}
    </div>
  );
}
