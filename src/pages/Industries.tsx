import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import industriesData from '../data/content/industries.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import ContentSection from '../components/ContentSection';

export default function Industries() {
  const title = getFirstHeading(industriesData);
  const tagline = getFirstParagraph(industriesData);

  const remaining = {
    ...industriesData,
    extracted: industriesData.extracted.filter(
      (item: { tag: string; text: string }) => !(item.tag.startsWith('h') && item.text === title) && !(item.tag === 'p' && item.text === tagline),
    ),
  };

  return (
    <>
      <Hero title={title} tagline={tagline} />
      <ContentSection className="mt-12">
        <ContentRenderer data={remaining} />
      </ContentSection>
    </>
  );
}
