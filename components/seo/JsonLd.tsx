import { serializeJsonLd } from "@/lib/seo/jsonld";

type JsonLdProps = {
  data: Record<string, unknown>;
  id?: string;
};

/**
 * Server-rendered JSON-LD script block with strict HTML/script escaping.
 * Always use this component instead of raw JSON.stringify so CMS/Supabase
 * content can never break out of <script>.
 */
export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
