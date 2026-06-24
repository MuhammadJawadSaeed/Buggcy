// Type declarations for JSON content files.
// This fixes "Property 'tag' does not exist on type 'never'" caused by
// TypeScript inferring never[] from empty extracted arrays in JSON files.

interface ContentItem {
  tag: string;
  text: string;
}

interface ContentJson {
  url: string;
  title: string;
  extracted: ContentItem[];
}

declare module '*/data/content/index.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/about.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/services.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/industries.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/why-buggcy.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/blog.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/careers.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/contact.json' {
  const value: ContentJson;
  export default value;
}

declare module '*/data/content/portfolio.json' {
  const value: ContentJson;
  export default value;
}
