"use client";
import { useContext } from "react";
import { AuthContext } from "@/app/contexts/authcontext";

export default function ProfilePage() {
  const auth = useContext(AuthContext);
  if (auth === null) throw new Error();
  const { token, setToken } = auth;

  const logout = () => {
    setToken("");
  };

  return (
    <main className="mt-24 flex h-full flex-col items-center gap-8">
      {token ? (
        <button
          onClick={logout}
          className="flex cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium transition-colors hover:bg-taupe-200"
        >
          로그아웃
        </button>
      ) : (
        <p>로그인 후에 사용할 수 있습니다.</p>
      )}
    </main>
  );
}
