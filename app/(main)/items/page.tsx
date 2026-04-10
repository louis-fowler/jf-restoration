import { fetchItems } from "@/lib/items";
import ItemsView from "./ItemsView";

export const revalidate = 60;

export default async function ItemsPage() {
  const items = await fetchItems();

  return (
    <div className="page">
      <div className="container">
        <h1 className="page__heading">Items for Sale</h1>
        <ItemsView items={items} />
      </div>
    </div>
  );
}
