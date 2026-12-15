import { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { published } from "@/server/modules/content/public";
import { metadata as seoMetadata, jsonLd } from "@/server/modules/content/seo";
import { origin } from "@/server/security/http";
import {
  getStorefrontProductBySlug,
  toRitualFormulation,
} from "@/lib/storefront-catalog";
import { WellnessProductDossier } from "@/components/wellness-product-dossier";
import { RitualDossier } from "@/components/ritual-dossier";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const record = await published("products", slug);
  if (record) {
    return seoMetadata(record, `/wellness/${slug}`);
  }
  const storefront = getStorefrontProductBySlug(slug);
  if (storefront) {
    return {
      title: `${storefront.title} | The Wellness House`,
      description: storefront.benefit,
      alternates: { canonical: `/wellness/${slug}` },
    };
  }
  return { title: "Product Not Found | The Wellness House" };
}

export default async function RitualDetailPage({ params }: Props) {
  const { slug } = await params;
  const record = await published("products", slug);
  const storefront = getStorefrontProductBySlug(slug);

  const ritual = record
    ? ({
        ...record.content,
        id: record.id,
        slug: record.slug,
      } as import("@/lib/types").RitualFormulation)
    : storefront
      ? toRitualFormulation(storefront)
      : null;

  if (!ritual) {
    notFound();
  }

  return (
    <>
      <script
        nonce={(await headers()).get("x-nonce") || undefined}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Product",
            name: storefront?.title || ritual.title,
            description: storefront?.benefit || ritual.subtitle,
            url: origin() + "/wellness/" + slug,
          }),
        }}
      />
      {storefront ? (
        <WellnessProductDossier ritual={ritual} />
      ) : (
        <RitualDossier ritual={ritual} />
      )}
    </>
  );
}
