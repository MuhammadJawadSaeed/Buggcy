import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import ContentSection from '../components/ContentSection';
import portfolioDataRaw from '../data/content/portfolio.json';
import MasonryGrid from '../components/ui/MasonryGrid';
import PortfolioCard from '../components/ui/PortfolioCard';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import { asPageContent } from '../types/content';

const portfolioData = asPageContent(portfolioDataRaw);

/**
 * Portfolio page – displays a hero banner derived from the first heading/paragraph
 * and then shows any list items from the extracted content as a masonry grid of
 * glass‑styled portfolio cards.
 */
export default function Portfolio() {
  const title = getFirstHeading(portfolioData);
  const tagline = getFirstParagraph(portfolioData);

  const remaining = {
    ...portfolioData,
    extracted: portfolioData.extracted.filter(
      (item) =>
        !(item.tag.startsWith('h') && item.text === title) &&
        !(item.tag === 'p' && item.text === tagline)
    ),
  };

  // Extract list items (li) as individual portfolio entries
  const portfolioItems = remaining.extracted.filter(item => item.tag === 'li');

  return (
    <>
      <Hero title={title} tagline={tagline} />
      <ContentSection className="mt-12">
        {/* Render any remaining non‑list content */}
        <ContentRenderer data={remaining} />
        {/* Render portfolio items if any */}
        {portfolioItems.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Portfolio</h2>
            <MasonryGrid>
              {portfolioItems.map((item, idx) => (
                <PortfolioCard
                  key={idx}
                  title={item.text.split(' – ')[0] ?? `Project ${idx + 1}`}
                  description={item.text}
                />
              ))}
            </MasonryGrid>
          </section>
        )}
      </ContentSection>
    </>
  );
}
