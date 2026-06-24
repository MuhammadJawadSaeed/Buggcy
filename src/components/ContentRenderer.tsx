import React from 'react';
import { cn } from '../lib/utils';
import { PageContent, ExtractedItem } from '../types/content';

/**
 * Renders the extracted JSON content for a page.
 * Expects data of the form:
 *   { title?: string, extracted: { tag: string; text: string }[] }
 */
export default function ContentRenderer({
  data,
  className,
}: {
  data: PageContent;
  className?: string;
}) {
  return (
    <article className={cn('prose prose-lg max-w-none', className)}>
      {data.title && <h1>{data.title}</h1>}
      {data.extracted.map((item: ExtractedItem, i: number) => {
        const Tag = item.tag as keyof React.JSX.IntrinsicElements;
        return <Tag key={i}>{item.text}</Tag>;
      })}
    </article>
  );
}
