"use client";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { FormContext } from "@/app/contexts/form-context";
import { useDebouncedCallback } from "use-debounce";
import { api } from "@/app/lib/api";
import type { KakaoPlace } from "@/app/types";
import FormSearch from "@/app/ui/form-search";
import FormDetails from "@/app/ui/form-details";

type PlacesResponse = {
  places: KakaoPlace[];
};

export default function PlaceForm({
  onClose,
  onSubmitComplete,
}: {
  onClose: () => void;
  onSubmitComplete: () => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<KakaoPlace[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<KakaoPlace | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [animateSearchEntry, setAnimateSearchEntry] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = useDebouncedCallback((term: string) => {
    setQuery(term);
  }, 300);
  const handleSelect = (item: KakaoPlace) => {
    setSelectedPlace(item);
    return;
  };
  const handleSubmit = async () => {
    if (selectedPlace === null) throw new Error("장소를 먼저 선택해 주세요.");
    const formData = new FormData();

    formData.append("kakaoPlaceId", selectedPlace.id);
    formData.append("name", selectedPlace.place_name);
    formData.append(
      "region",
      selectedPlace.address_name.trim().split(/\s+/)[0],
    );
    formData.append("address", selectedPlace.address_name);
    formData.append("latitude", selectedPlace.y);
    formData.append("longitude", selectedPlace.x);
    if (selectedFile) formData.append("image", selectedFile, selectedFile.name);

    const { data } = await api.post("/api/places", formData);
    console.log(data);
    onSubmitComplete();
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
        layout
        initial={{ scale: 0.8, y: 96 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0, y: 48 }}
        transition={{ type: "spring", duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
        className="mx-2 flex h-3/4 w-full max-w-3xl flex-col items-center overflow-hidden rounded-lg border-2 border-taupe-200 bg-taupe-100 p-2 shadow-2xl shadow-taupe-300"
      >
        <div className="relative min-h-0 w-full flex-1">
          <FormContext
            value={{
              query,
              results,
              selectedPlace,
              selectedFile,
              animateSearchEntry,
              isLoading,
              onSearchInput: (value) => {
                if (!value.trim()) {
                  handleSearch.cancel();
                  setQuery("");
                  setResults([]);
                  return;
                }
                handleSearch(value);
              },
              onSelect: handleSelect,
              onEntryAnimationComplete: () => setAnimateSearchEntry(false),
              onFileChange: (file) => setSelectedFile(file),
              onBack: () => {
                setAnimateSearchEntry(true);
                setSelectedPlace(null);
                setSelectedFile(null);
              },
              onSubmit: handleSubmit,
            }}
          >
            <AnimatePresence>
              {!selectedPlace ? (
                <FormSearch key="search" />
              ) : (
                <FormDetails key="details" />
              )}
            </AnimatePresence>
          </FormContext>
        </div>
      </motion.div>
    </motion.div>
  );
}
