import { webApplicationSchema } from "@/lib/seo";

export default function CalculatorSchema({
  idPath,
  name,
  urlPath,
  description,
}: {
  idPath: string;
  name: string;
  urlPath: string;
  description: string;
}) {
  const jsonLd = webApplicationSchema({ idPath, name, urlPath, description });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
