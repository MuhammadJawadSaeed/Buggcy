import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import aboutData from '../data/content/about.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import ContentSection from '../components/ContentSection';

export default function About() {
  const title = getFirstHeading(aboutData);
  const tagline = getFirstParagraph(aboutData);

  const remaining = {
    ...aboutData,
    extracted: (aboutData.extracted as { tag: string; text: string }[]).filter(
      item => !(item.tag.startsWith('h') && item.text === title) && !(item.tag === 'p' && item.text === tagline),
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
