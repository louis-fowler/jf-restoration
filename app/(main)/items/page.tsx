import Link from "next/link";
import { fetchItems } from "@/lib/items";

export const revalidate = 60;

export default async function ItemsPage() {
  const items = await fetchItems();

  return (
    <div className="page">
      <div className="container">
        <h1 className="page__heading">Items for Sale</h1>
        <p className="plp__notice">
          To make up to date listings, please contact us.{" "}
          <Link href="/contact" className="plp__notice-link">
            Find us here
          </Link>
          .
        </p>
        <ul className="plp__grid">
          {items.map((item) => (
            <li key={item.id}>
              <Link href={`/items/${item.slug}`} className="item-card">
                <div className="item-card__image-wrap">
                  <img
                    src={item.images[0]}
                    alt={item.name}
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
