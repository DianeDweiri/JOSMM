'use client';

export default function RenderContent({ text }: { text: string }) {
  if (!text) return null;

  // Split text by URLs and render links
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return (
    <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.9, fontSize: '1.05rem' }}>
      {parts.map((part, i) => {
        if (urlRegex.test(part)) {
          return (
            
              <a
              key={i}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--accent-orange)',
                textDecoration: 'underline',
                wordBreak: 'break-all',
                fontWeight: 500,
              }}
            >
              {part}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </div>
  );
}
