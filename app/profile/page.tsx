"use client";
import { useAuth } from "@/app/contexts/auth-context";

export default function ProfilePage() {
  const { user, loading, logout } = useAuth();

  return (
    <main className="mt-8 flex h-full flex-col items-center gap-8">
      {loading ? (
        <p>불러오는 중...</p>
      ) : user ? (
        <>
          <p>{user.email}</p>
          <button
            onClick={logout}
            className="flex cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium transition-colors hover:bg-taupe-200"
          >
            로그아웃
          </button>
        </>
      ) : (
        <p>로그인 후에 사용할 수 있습니다.</p>
      )}
    </main>
  );
}
