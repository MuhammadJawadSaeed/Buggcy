/**
 * Helper utilities for parsing the extracted JSON content.
 */
import { PageContent } from '../types/content';

export function getFirstHeading(data: PageContent): string {
  const heading = data.extracted.find(item => item.tag.startsWith('h'));
  return heading?.text ?? '';
}

export function getFirstParagraph(data: PageContent): string {
  const paragraph = data.extracted.find(item => item.tag === 'p');
  return paragraph?.text ?? '';
}
