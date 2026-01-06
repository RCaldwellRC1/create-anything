import useAuth from "@/utils/useAuth";

function MainComponent() {
  const { signOut } = useAuth();
  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  };
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black p-4">
      <div className="w-full max-w-md rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] p-8">
        <h1 className="mb-8 text-center text-3xl font-bold text-white font-plus-jakarta">
          Sign Out
        </h1>

        <button
          onClick={handleSignOut}
          className="w-full rounded-lg bg-[#FC5200] px-4 py-3 text-base font-medium text-white transition-colors hover:bg-[#E04800] focus:outline-none focus:ring-2 focus:ring-[#FC5200] focus:ring-offset-2 disabled:opacity-50"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default MainComponent;
