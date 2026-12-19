import { webApplicationSchema } from "@/lib/seo";

export default function WebApplicationJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const jsonLd = webApplicationSchema({
    idPath: path,
    name,
    urlPath: path,
    description,
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
