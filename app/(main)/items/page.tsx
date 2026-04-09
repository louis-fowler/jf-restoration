import Link from "next/link";
import Image from "next/image";
import { fetchItems } from "@/lib/items";

export const revalidate = 60;

export default async function ItemsPage() {
  const items = await fetchItems();

  return (
    <div className="page">
      <div className="container">
        <h1 className="page__heading">Items for Sale</h1>
        <ul className="plp__grid">
          {items.map((item) => (
            <li key={item.id}>
              <Link href={`/items/${item.slug}`} className="item-card">
                <div className="item-card__image-wrap">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="item-card__image"
                  />
                  {item.sold && (
                    <span className="item-card__badge item-card__badge--sold">
                      Sold
                    </span>
                  )}
                </div>
                <div className="item-card__info">
                  <p className="item-card__name">{item.name}</p>
                  <p
                    className={[
                      "item-card__price",
                      item.sold ? "item-card__price--sold" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {item.sold
                      ? "Sold"
                      : item.price !== null
                        ? `NZ$${item.price.toLocaleString("en-NZ", { minimumFractionDigits: 2 })}`
                        : "POA"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
