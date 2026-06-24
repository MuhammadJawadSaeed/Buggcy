export interface ExtractedItem {
  tag: string;
  text: string;
}

export interface PageContent {
  url?: string;
  title?: string;
  extracted: ExtractedItem[];
}

/**
 * Helper to cast raw JSON data (which TypeScript may infer as `never[]`
 * for empty arrays) to a properly-typed PageContent object.
 */
export function asPageContent(data: unknown): PageContent {
  const raw = data as Record<string, unknown>;
  return {
    url: (raw.url as string) ?? undefined,
    title: (raw.title as string) ?? undefined,
    extracted: (raw.extracted as ExtractedItem[]) ?? [],
  };
}
