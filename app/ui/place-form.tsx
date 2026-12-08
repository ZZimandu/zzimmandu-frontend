"use client";
import axios from "axios";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";

type Place = {
  id: string;
  place_name: string;
  road_address_name: string;
  address_name: string;
  place_url: string;
  x: string;
  y: string;
};

type PlacesResponse = {
  places: Place[];
};

export default function PlaceForm({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Place[]>([]);

  const handleSearch = useDebouncedCallback((term: string) => {
    setQuery(term);
  }, 300);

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
        className="mx-2 flex h-3/4 w-full max-w-3xl flex-col items-center gap-4 rounded-lg border-2 border-taupe-200 bg-taupe-100 p-2 shadow-2xl shadow-taupe-300"
      >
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
        <div className="flex h-full w-full scrollbar-thin scrollbar-thumb-taupe-400 flex-col gap-2 overflow-y-scroll">
          {results &&
            results.map((item) => (
              <div
                key={item.id}
                className="flex w-full cursor-pointer flex-col rounded-lg p-2 transition-colors hover:bg-taupe-200"
              >
                <h4 className="font-medium">{item.place_name}</h4>
                <p>{item.address_name}</p>
              </div>
            ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
