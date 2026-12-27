const API_URL = import.meta.env.VITE_API_URL;

export type Me = {
  displayName: string;
  balance: number;
  isNewUser: boolean;
};

export const fetchMe = async (token: string): Promise<Me> => {
  const res = await fetch(`${API_URL}users/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Failed to load user (${res.status})`);

  const me = (await res.json()) as Me;
  return me;
};
