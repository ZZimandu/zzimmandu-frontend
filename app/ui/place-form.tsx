"use client";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import type { KakaoPlace } from "@/app/types";

type PlacesResponse = {
  places: KakaoPlace[];
};

export default function PlaceForm({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<KakaoPlace[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<KakaoPlace | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = useDebouncedCallback((term: string) => {
    setQuery(term);
  }, 300);
  const handleSelect = (item: KakaoPlace) => {
    setSelectedPlace(item);
    return;
  };

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const term = query.trim();
    if (!term) return;
    const controller = new AbortController();

    async function fetchPlaces() {
      try {
        setIsLoading(true);
        const { data } = await axios.post<PlacesResponse>(
          "/api/places",
          { query: term },
          { signal: controller.signal },
        );
        setResults(data.places);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Search failed:", error);
        }
      } finally {
        setIsLoading(false);
      }
    }
    void fetchPlaces();

    return () => controller.abort();
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex h-dvh w-dvw items-center justify-center bg-taupe-900/40"
    >
      <motion.div
        initial={{ scale: 0.8, y: 96 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0, y: 48 }}
        transition={{ type: "spring", duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
        className="mx-2 flex h-3/4 w-full max-w-3xl flex-col items-center rounded-lg border-2 border-taupe-200 bg-taupe-100 p-2 shadow-2xl shadow-taupe-300"
      >
        <AnimatePresence>
          <motion.div className="flex h-full w-full flex-col items-center gap-4">
            <input
              type="text"
              placeholder="장소 검색"
              className="w-full rounded-lg border border-taupe-300 bg-taupe-200 p-3 focus:outline-none"
              onChange={(e) => {
                const value = e.target.value;
                if (!value.trim()) {
                  handleSearch.cancel();
                  setQuery("");
                  setResults([]);
                  return;
                }
                handleSearch(value);
              }}
            />
            <div className="flex h-full w-full scrollbar-thin scrollbar-thumb-taupe-400 flex-col gap-2 overflow-y-scroll text-taupe-400">
              {!query && (
                <p className="flex h-full w-full items-center justify-center">
                  검색어를 입력해 주세요.
                </p>
              )}
              {results.length > 0 ? (
                results.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="flex w-full cursor-pointer flex-col rounded-lg p-2 text-taupe-900 transition-colors hover:bg-taupe-200"
                  >
                    <h4 className="font-medium">{item.place_name}</h4>
                    <p>{item.address_name}</p>
                  </div>
                ))
              ) : isLoading ? (
                <p className="flex h-full w-full items-center justify-center">
                  불러오는중...
                </p>
              ) : (
                query && (
                  <p className="flex h-full w-full items-center justify-center">
                    검색 결과가 없습니다.
                  </p>
                )
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
