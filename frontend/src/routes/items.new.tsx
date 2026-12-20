import { createFileRoute } from "@tanstack/react-router";
import { AddItemForm } from "../components/items/AddItemForm";

export const Route = createFileRoute("/items/new")({
  component: () => <AddItemForm />,
});
