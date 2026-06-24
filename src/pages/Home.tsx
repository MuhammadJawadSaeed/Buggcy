import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import ContentSection from '../components/ContentSection';
import homeDataRaw from '../data/content/index.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import { asPageContent } from '../types/content';

const homeData = asPageContent(homeDataRaw);

export default function Home() {
  const title = getFirstHeading(homeData);
  const tagline = getFirstParagraph(homeData);

  // Remove the used heading/paragraph from the rest of the content
  const remaining = {
    ...homeData,
    extracted: homeData.extracted.filter(
      (item) =>
        !(item.tag.startsWith('h') && item.text === title) &&
        !(item.tag === 'p' && item.text === tagline)
    ),
  };

  return (
    <>
      <Hero title={title} tagline={tagline} />
      {/* Render the rest of the page content using a styled section */}
      <ContentSection className="mt-12">
        <ContentRenderer data={remaining} />
      </ContentSection>
    </>
  );
}
