import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import ContentSection from '../components/ContentSection';
import contactDataRaw from '../data/content/contact.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import { asPageContent } from '../types/content';

const contactData = asPageContent(contactDataRaw);

export default function Contact() {
  const title = getFirstHeading(contactData);
  const tagline = getFirstParagraph(contactData);

  const remaining = {
    ...contactData,
    extracted: contactData.extracted.filter(
      (item) =>
        !(item.tag.startsWith('h') && item.text === title) &&
        !(item.tag === 'p' && item.text === tagline)
    ),
  };

  return (
    <>
      <Hero title={title} tagline={tagline} />
      <ContentSection className="mt-12">
        <ContentRenderer data={remaining} className="mt-12" />
      </ContentSection>
    </>
  );
}
