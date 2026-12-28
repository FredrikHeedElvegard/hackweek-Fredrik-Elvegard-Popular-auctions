import { useQueryClient } from "@tanstack/react-query";

const WelcomeNewUser = ({ username }: { username: string }) => {
  const queryClient = useQueryClient();

  const handleClick = () => {
    queryClient.invalidateQueries({ queryKey: ["me"] });
    queryClient.invalidateQueries({ queryKey: ["allItems"] });
    queryClient.invalidateQueries({ queryKey: ["myItems"] });
    queryClient.invalidateQueries({ queryKey: ["detailedItem"] });
  };
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="max-w-md rounded-xl bg-card p-8 text-center text-ink shadow-xl">
        <h2 className="mb-3 text-2xl font-bold">Welcome {username}!</h2>
        <p className="mb-6">
          You've been given three fictional items. Put them on auction or keep
          them. You get 30 000 kr balance to bid with.
        </p>
        <button
          onClick={handleClick}
          type="button"
          className="cursor-pointer rounded-lg bg-nav px-6 py-3 font-semibold text-cream transition hover:bg-nav/85 active:scale-95"
        >
          Let's get started!
        </button>
      </div>
    </div>
  );
};

export default WelcomeNewUser;
