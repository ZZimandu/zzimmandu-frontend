"use client";
import { createContext, useContext } from "react";
import type { KakaoPlace } from "@/app/types";

type FormContextType = {
  query: string;
  results: KakaoPlace[];
  selectedPlace: KakaoPlace | null;
  selectedFile: File | null;
  animateSearchEntry: boolean;
  isLoading: boolean;
  onSearchInput: (value: string) => void;
  onSelect: (place: KakaoPlace) => void;
  onEntryAnimationComplete: () => void;
  onFileChange: (file: File | null) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export const FormContext = createContext<FormContextType | null>(null);

export function useForm() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("useForm must be used inside FormContextProvider");
  return ctx;
}
