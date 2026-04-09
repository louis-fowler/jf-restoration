import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { fetchItems } from "@/lib/items";

export const revalidate = 60;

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

  return (
    <div className="page">
      <div className="container">
        <Link href="/items" className="pdp__back">
          ← Back to items
        </Link>

        <div className="pdp__grid">
          <div className="pdp__images">
            <div className="pdp__main-image">
              <Image
                src={item.images[0]}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
            {item.images.length > 1 && (
              <div className="pdp__thumbnails">
                {item.images.map((src, i) => (
                  <div
                    key={i}
                    className={`pdp__thumb${i === 0 ? " pdp__thumb--active" : ""}`}
                  >
                    <Image
                      src={src}
                      alt={`${item.name} view ${i + 1}`}
                      fill
                      sizes="70px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h1 className="pdp__heading">
              {item.name}
              {item.sold && <span className="sold-badge">Sold</span>}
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
              <div className="pdp__dimensions">
                <p className="pdp__dimensions-title">Dimensions</p>
                <table className="pdp__dimensions-table">
                  <tbody>
                    {item.dimensions.map((dim) => (
                      <tr key={dim.label}>
                        <td className="pdp__dimensions-label">{dim.label}</td>
                        <td className="pdp__dimensions-value">{dim.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="pdp__enquiry">
              <p>
                For all purchase enquiries, contact us or phone{" "}
                <a href="tel:+6493609945" className="pdp__enquiry-link">
                  (09) 360 9945
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:johnguyjfowler@gmail.com"
                  className="pdp__enquiry-link"
                >
                  johnguyjfowler@gmail.com
                </a>
                .
              </p>
              <p>Viewings are by appointment only.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
