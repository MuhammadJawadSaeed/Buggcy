import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import ContentSection from '../components/ContentSection';
import blogDataRaw from '../data/content/blog.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import { asPageContent } from '../types/content';

const blogData = asPageContent(blogDataRaw);

export default function Blog() {
  const title = getFirstHeading(blogData);
  const tagline = getFirstParagraph(blogData);

  const remaining = {
    ...blogData,
    extracted: blogData.extracted.filter(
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
