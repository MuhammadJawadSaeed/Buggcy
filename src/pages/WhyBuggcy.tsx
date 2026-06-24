import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import whyData from '../data/content/why-buggcy.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import ContentSection from '../components/ContentSection';

export default function WhyBuggcy() {
  const title = getFirstHeading(whyData);
  const tagline = getFirstParagraph(whyData);

  const remaining = {
    ...whyData,
    extracted: whyData.extracted.filter(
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
