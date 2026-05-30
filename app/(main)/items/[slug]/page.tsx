import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { fetchItems } from "@/lib/items";
import ImageGallery from "./ImageGallery";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const items = await fetchItems();
  const item = items.find((i) => i.slug === slug);

  if (!item) return {};

  return {
    title: item.name,
    description: item.description,
    openGraph: {
      title: `${item.name} | John Fowler Restoration`,
      description: item.description,
      type: "website",
      ...(item.images[0] && {
        images: [{ url: item.images[0], alt: item.name }],
      }),
    },
  };
}

export async function generateStaticParams() {
  const items = await fetchItems();
  return items.map((item) => ({ slug: item.slug }));
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const items = await fetchItems();
  const item = items.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.description,
    image: item.images,
    brand: {
      "@type": "Brand",
      name: "John Fowler Restoration",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "NZD",
      availability: item.sold
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
      ...(item.price !== null && !item.sold && { price: item.price }),
      seller: {
        "@type": "Organization",
        name: "John Fowler Restoration",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
    <div className="pdp">
      <div className="pdp__inner">
        {/* ── Left: gallery ──────────────────────── */}
        <div>
          <Link href="/items" className="pdp__back">
            ← Back to items
          </Link>
          <ImageGallery images={item.images} name={item.name} />
        </div>

        {/* ── Right: info ────────────────────────── */}
        <div className="pdp__info">
          <div className="eyebrow">
            No. {item.id} · {item.category}
          </div>

          <h1 className="pdp__heading">
            {item.sold ? (
              <>
                {item.name}{" "}
                <span className="pdp__sold-badge">Sold</span>
              </>
            ) : (
              <em>{item.name}</em>
            )}
          </h1>

          {!item.sold && item.price !== null && (
            <p className="pdp__price">
              NZ$
              {item.price.toLocaleString("en-NZ", {
                minimumFractionDigits: 2,
              })}
            </p>
          )}

          <p className="pdp__description">{item.description}</p>

          {item.dimensions.length > 0 && (
            <div className="pdp__specs">
              <p className="pdp__specs-title">Dimensions</p>
              {item.dimensions.map((dim) => (
                <div className="pdp__spec-row" key={dim.label}>
                  <span className="pdp__spec-key">{dim.label}</span>
                  <span className="pdp__spec-val">{dim.value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pdp__cta">
            <a href="tel:0936099450" className="btn btn-primary">
              Enquire about this piece <span className="arrow">→</span>
            </a>
            <Link href="/items" className="btn btn-ghost">
              See all items
            </Link>
            <small>
              For all purchase enquiries, phone{" "}
              <a href="tel:0936099450" className="pdp__cta-link">
                (09) 360 9945
              </a>{" "}
              or email{" "}
              <a
                href="mailto:johngrey.fowler@gmail.com"
                className="pdp__cta-link"
              >
                johngrey.fowler@gmail.com
              </a>
              . Viewings are by appointment.
            </small>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
