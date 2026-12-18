import React from 'react';

/**
 * Renders plain text with `**bold**` spans styled in primary ink for quick scanning.
 */
export function renderHighlightedText(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-ink-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
