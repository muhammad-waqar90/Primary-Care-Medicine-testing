import DOMPurify from 'dompurify';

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
    <div id={id} role="region" style={{ borderBottom: '1px solid #13043F' }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`${id}-content`}
        className="flex items-center justify-between w-full text-left"
        style={{ padding: '24px 0', cursor: 'pointer' }}
      >
        <span
          style={{
            fontSize: '19px',
            fontWeight: 600,
            color: '#24076D',
            lineHeight: '1.4',
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: '24px',
            color: '#13043F',
            fontWeight: 300,
            flexShrink: 0,
            marginLeft: '16px',
          }}
        >
          {isExpanded ? '−' : '+'}
        </span>
      </button>

      {isExpanded && (
        <div
          id={`${id}-content`}
          role="region"
          aria-labelledby={`${id}-trigger`}
          className="article-content"
          style={{
            paddingBottom: '24px',
            fontSize: '16px',
            lineHeight: '1.7',
            color: '#13043F',
          }}
          dangerouslySetInnerHTML={{
            __html: sanitiseHtml(content),
          }}
        />
      )}
    </div>
  );
}
