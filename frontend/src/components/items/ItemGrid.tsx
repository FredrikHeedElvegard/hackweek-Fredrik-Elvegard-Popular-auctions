import { MockBox } from "../MockBox";
import { ItemCard } from "./ItemCard";

export const ItemGrid = () => (
  <MockBox name="ItemGrid">
    <div className="grid grid-cols-4 gap-3">
      <ItemCard />
      <ItemCard />
      <ItemCard />
      <ItemCard />
    </div>
  </MockBox>
);
