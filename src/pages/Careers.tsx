import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import ContentSection from '../components/ContentSection';
import careersDataRaw from '../data/content/careers.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import { asPageContent } from '../types/content';

const careersData = asPageContent(careersDataRaw);

export default function Careers() {
  const title = getFirstHeading(careersData);
  const tagline = getFirstParagraph(careersData);

  const remaining = {
    ...careersData,
    extracted: careersData.extracted.filter(
      (item) =>
        !(item.tag.startsWith('h') && item.text === title) &&
        !(item.tag === 'p' && item.text === tagline)
    ),
  };

  return (
    <>
      <Hero title={title} tagline={tagline} />
      <ContentSection className="mt-12"><ContentRenderer data={remaining} /></ContentSection>
    </>
  );
}
