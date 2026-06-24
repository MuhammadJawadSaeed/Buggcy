import React from 'react';
import Hero from '../sections/Hero';
import ContentRenderer from '../components/ContentRenderer';
import ContentSection from '../components/ContentSection';
import BentoGrid from '../components/ui/BentoGrid';
import FeatureCard from '../components/ui/FeatureCard';
import servicesDataRaw from '../data/content/services.json';
import { getFirstHeading, getFirstParagraph } from '../utils/contentHelpers';
import { asPageContent } from '../types/content';

const servicesData = asPageContent(servicesDataRaw);

export default function Services() {
  const title = getFirstHeading(servicesData);
  const tagline = getFirstParagraph(servicesData);

  const remaining = {
    // Extract any list items (li) as feature descriptions for the grid
    // If the page uses bullet points to list services, we turn each into a card
    ...servicesData,
    extracted: servicesData.extracted.filter(
      (item) =>
        !(item.tag.startsWith('h') && item.text === title) &&
        !(item.tag === 'p' && item.text === tagline)
    ),
  };

  // Gather list items as feature descriptions
  const features = remaining.extracted
    .filter(item => item.tag === 'li')
    .map(item => item.text);

return (
  <>
    <Hero title={title} tagline={tagline} />
    <ContentSection className="mt-12">
      {/* Render generic content first */}
      <ContentRenderer data={remaining} />
      {/* Extract list items as feature cards */}
      {features.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Our Services</h2>
          <BentoGrid>
            {features.map((desc, idx) => (
              <FeatureCard
                key={idx}
                title={desc.split(' – ')[0] ?? `Service ${idx + 1}`}
                description={desc}
              />
            ))}
          </BentoGrid>
        </section>
      )}
    </ContentSection>
  </>
);
}
