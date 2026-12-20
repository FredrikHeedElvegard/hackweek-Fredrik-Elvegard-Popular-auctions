import { createFileRoute } from "@tanstack/react-router";
import { ItemFilters } from "../components/items/ItemFilters";
import { ItemGrid } from "../components/items/ItemGrid";

export const Route = createFileRoute("/collection")({
  component: () => (
    <>
      <ItemFilters />
      <ItemGrid />
    </>
  ),
});
