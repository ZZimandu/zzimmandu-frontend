"use client";
import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <main className="mt-24 flex w-full flex-col items-center gap-8">
      <p>존재하지 않는 페이지 입니다.</p>
      <button
        onClick={() => router.back()}
        className="shrink-0 cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium transition-colors hover:bg-taupe-200"
      >
        돌아가기
      </button>
    </main>
  );
}
