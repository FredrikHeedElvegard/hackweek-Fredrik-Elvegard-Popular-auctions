const API_URL = import.meta.env.VITE_API_URL;

export const addItemView = async (itemId: number, token: string) => {
  await fetch(`${API_URL}items/${itemId}/views`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
};
