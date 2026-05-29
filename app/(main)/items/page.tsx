import type { Metadata } from "next";
import { fetchItems } from "@/lib/items";
import ItemsView from "./ItemsView";

export const metadata: Metadata = {
  title: "Items for Sale",
  description:
    "Vintage and antique furniture for sale from John Fowler Restoration. Each piece is sourced around New Zealand and professionally restored at the Grey Lynn workshop.",
  openGraph: {
    title: "Items for Sale | John Fowler Restoration",
    description:
      "Vintage and antique furniture for sale — sourced around New Zealand and restored at the Grey Lynn workshop.",
  },
};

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
            A rotating shelf of vintage and antique pieces - most sourced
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
