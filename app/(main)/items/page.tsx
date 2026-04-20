import { fetchItems } from "@/lib/items";
import ItemsView from "./ItemsView";

export const revalidate = 60;

export default async function ItemsPage() {
  const items = await fetchItems();

  return (
    <>
      <section className="plp-hdr">
        <div className="plp-hdr__inner">
          <div className="eyebrow">Currently on the floor</div>
          <h1>
            Items <em>for sale.</em>
          </h1>
          <p>
            A rotating shelf of vintage and antique pieces — most sourced
            around New Zealand, then patiently repaired and refinished here at
            the bench.
          </p>
        </div>
      </section>
      <div className="plp-wrapper">
        <ItemsView items={items} />
      </div>
    </>
  );
}
