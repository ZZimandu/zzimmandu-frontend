"use client";
import { AnimatePresence } from "motion/react";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/app/contexts/auth-context";
import { api } from "@/app/lib/api";
import type { Place } from "@/app/types";
import clsx from "clsx";
import PlaceCard from "@/app/ui/place-card";
import PlaceForm from "@/app/ui/place-form";
import PlaceFilter from "@/app/ui/place-filter";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <main className="mt-8 flex w-full flex-col items-center">
          <p>불러오는 중...</p>
        </main>
      }
    >
      <Home />
    </Suspense>
  );
}

function Home() {
  const [placeList, setPlaceList] = useState<Place[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user, loading } = useAuth();
  const searchParams = useSearchParams();
  const query = searchParams.get("query");

  const closeForm = () => {
    setIsFormOpen(false);
  };
  const handleSubmitComplete = () => {
    setIsFormOpen(false);
    if (!user) return;

    const loadData = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get("/api/places");
        setPlaceList(data);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  };
  const closeFilter = () => {
    setIsFilterOpen(false);
  };

  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get("/api/places");
        setPlaceList(data);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [user]);

  if (loading)
    return (
      <main className="mt-8 flex w-full flex-col items-center">
        <p>불러오는 중...</p>
      </main>
    );

  if (!user)
    return (
      <main className="mt-8 flex w-full flex-col items-center">
        <p>로그인 후에 사용할 수 있습니다.</p>
      </main>
    );

  return (
    <main className="flex w-full flex-col">
      <AnimatePresence>
        {isFormOpen && (
          <PlaceForm
            onClose={closeForm}
            onSubmitComplete={handleSubmitComplete}
          />
        )}
        {isFilterOpen && <PlaceFilter onClose={closeFilter} />}
      </AnimatePresence>
      <div className="flex w-full flex-col items-center">
        <div className="sticky top-14 z-20 flex w-full justify-center gap-2 bg-linear-to-b from-taupe-100 from-80% to-transparent py-8">
          <button
            onClick={() => setIsFormOpen(true)}
            className={clsx(
              "shrink-0 cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium outline-taupe-300 transition-colors focus:outline-1",
              isFormOpen ? "bg-taupe-200" : "hover:bg-taupe-200",
            )}
          >
            장소 추가
          </button>
          <button
            onClick={() => setIsFilterOpen(true)}
            className={clsx(
              "shrink-0 cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium outline-taupe-300 transition-colors focus:outline-1",
              isFilterOpen ? "bg-taupe-200" : "hover:bg-taupe-200",
            )}
          >
            필터
          </button>
        </div>

        {isLoading ? (
          <div className="mt-8 flex flex-col items-center">
            <p className="text-sm text-taupe-500">불러오는 중...</p>
          </div>
        ) : placeList.length > 0 ? (
          <div className="mx-2 mb-96 flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-6">
            {placeList.map((item) => (
              <PlaceCard key={item.id} place={item} />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center">
            <p className="text-sm text-taupe-500">
              {query ? "검색 결과가 없습니다." : "저장된 장소가 없습니다."}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
