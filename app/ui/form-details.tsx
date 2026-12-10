import * as motion from "motion/react-client";
import { useForm } from "@/app/contexts/form-context";

export default function FormDetails() {
  const { selectedPlace, selectedFile, onFileChange, onBack, onSubmit } =
    useForm();
  return (
    <motion.div
      initial={{ x: "105%" }}
      animate={{ x: 0 }}
      exit={{ x: "105%" }}
      transition={{ type: "spring", duration: 0.6, bounce: 0.1 }}
      className="absolute inset-0 flex h-full w-full flex-col items-center gap-2"
    >
      <div className="flex h-fit w-full items-center gap-4">
        <button
          onClick={onBack}
          className="cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium outline-taupe-300 transition-colors hover:bg-taupe-200 focus:outline-1"
        >
          돌아가기
        </button>
        <p className="flex w-full flex-1 truncate font-medium">
          {selectedPlace ? selectedPlace.place_name : "장소명이 없습니다."}
        </p>
      </div>

      <div className="flex min-h-0 w-full flex-1 flex-col gap-2">
        <label className="flex w-full flex-1 cursor-pointer items-center justify-center rounded-lg border border-taupe-200 px-4 py-3 text-center outline-1 outline-transparent transition-colors outline-dashed focus-within:outline-taupe-500 hover:bg-taupe-200">
          <input
            type="file"
            accept="image/png, image/jpeg"
            onChange={(e) => onFileChange(e.currentTarget.files?.[0] ?? null)}
            className="sr-only"
          />
          <span className="truncate text-sm text-taupe-500">
            {selectedFile?.name || "이미지 업로드"}
          </span>
        </label>
        <button
          onClick={onSubmit}
          className="w-full cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium outline-taupe-300 transition-colors hover:bg-taupe-200 focus:outline-1"
        >
          확인
        </button>
      </div>
    </motion.div>
  );
}
