import { useState } from 'react';
import type { ContentBlock } from '../../types/course';

function formatInlineText(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code style="background:rgba(78,168,222,0.12);padding:1px 6px;border-radius:4px;font-family:var(--font-mono);font-size:0.88em;color:var(--surf-blue)">$1</code>');
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button className="code-block-copy" onClick={handleCopy}>
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

export default function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p
                key={index}
                className="content-paragraph"
                dangerouslySetInnerHTML={{ __html: formatInlineText(block.text) }}
              />
            );

          case 'boldText':
            return (
              <p key={index} className="content-bold-text">
                <strong className="content-bold-label">{block.label}</strong>{' '}
                <span dangerouslySetInnerHTML={{ __html: formatInlineText(block.text) }} />
              </p>
            );

          case 'heading': {
            if (block.level === 2) return <h2 key={index}>{block.text}</h2>;
            if (block.level === 3) return <h3 key={index}>{block.text}</h3>;
            return <h4 key={index}>{block.text}</h4>;
          }

          case 'callout': {
            const icons = { info: '\u2139\uFE0F', warning: '\u26A0\uFE0F', tip: '\uD83D\uDCA1' };
            return (
              <div key={index} className={`callout callout-${block.variant}`}>
                <div className="callout-title">
                  <span>{icons[block.variant]}</span>
                  {block.title}
                </div>
                <p
                  className="callout-text"
                  dangerouslySetInnerHTML={{ __html: formatInlineText(block.text) }}
                />
              </div>
            );
          }

          case 'code':
            return (
              <div key={index} className="code-block">
                <div className="code-block-header">
                  <span className="code-block-lang">{block.language}</span>
                  <CopyButton text={block.code} />
                </div>
                <pre><code>{block.code}</code></pre>
              </div>
            );

          case 'table':
            return (
              <div key={index} className="content-table-wrapper">
                <table className="content-table">
                  <thead>
                    <tr>
                      {block.headers.map((header, i) => (
                        <th key={i}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            dangerouslySetInnerHTML={{ __html: formatInlineText(cell) }}
                          />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'orderedList':
            return (
              <ol key={index} className="content-list">
                {block.items.map((item, i) => (
                  <li
                    key={i}
                    dangerouslySetInnerHTML={{ __html: formatInlineText(item) }}
                  />
                ))}
              </ol>
            );

          case 'unorderedList':
            return (
              <ul key={index} className="content-list">
                {block.items.map((item, i) => (
                  <li
                    key={i}
                    dangerouslySetInnerHTML={{ __html: formatInlineText(item) }}
                  />
                ))}
              </ul>
            );

          case 'numberedSteps':
            return (
              <div key={index} className="numbered-steps">
                {block.steps.map((step, i) => (
                  <div key={i} className="step">
                    <div className="step-number">{step.number}</div>
                    <div className="step-content">
                      <h4>{step.title}</h4>
                      <p dangerouslySetInnerHTML={{ __html: formatInlineText(step.description) }} />
                    </div>
                  </div>
                ))}
              </div>
            );

          case 'comparison':
            return (
              <div key={index} className="content-table-wrapper">
                <table className="content-table">
                  <thead>
                    <tr>
                      {block.headers.map((header, i) => (
                        <th key={i}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.cells.map((cell, ci) => (
                          <td
                            key={ci}
                            dangerouslySetInnerHTML={{ __html: formatInlineText(cell) }}
                          />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'vocabulary':
            return (
              <div key={index} className="vocabulary-list">
                {block.terms.map((item, i) => (
                  <div key={i} className="vocabulary-item">
                    <div className="vocabulary-term">{item.term}</div>
                    <div
                      className="vocabulary-def"
                      dangerouslySetInnerHTML={{ __html: formatInlineText(item.definition) }}
                    />
                  </div>
                ))}
              </div>
            );

          default:
            return null;
        }
      })}
    </>
  );
}
