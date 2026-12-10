import * as motion from "motion/react-client";
import { useForm } from "@/app/contexts/form-context";

export default function FormSearch() {
  const {
    query,
    results,
    animateSearchEntry,
    isLoading,
    onSearchInput,
    onSelect,
    onEntryAnimationComplete,
  } = useForm();

  return (
    <motion.div
      initial={animateSearchEntry ? { x: "-105%" } : false}
      animate={{ x: 0 }}
      exit={{ x: "-105%" }}
      onAnimationComplete={() => {
        if (animateSearchEntry) onEntryAnimationComplete();
      }}
      transition={{ type: "spring", duration: 0.6, bounce: 0.1 }}
      className="absolute inset-0 flex h-full w-full flex-col items-center gap-4"
    >
      <input
        type="text"
        placeholder="장소 검색"
        className="w-full rounded-lg border border-taupe-300 bg-taupe-200 p-3 outline-taupe-400 focus:outline-1"
        onChange={(e) => onSearchInput(e.target.value)}
      />

      <div className="flex min-h-0 w-full flex-1 scrollbar-thin scrollbar-thumb-taupe-400 flex-col gap-2 overflow-y-scroll text-taupe-400">
        {!query && (
          <p className="flex h-full w-full items-center justify-center">
            검색어를 입력해 주세요.
          </p>
        )}

        {results.length > 0 ? (
          results.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="flex w-full cursor-pointer flex-col items-start rounded-lg px-3 py-2 text-taupe-900 ring-taupe-300 transition-colors hover:bg-taupe-200 focus:ring-1 focus:outline-none focus:ring-inset"
            >
              <h4 className="font-medium">{item.place_name}</h4>
              <p>{item.address_name}</p>
            </button>
          ))
        ) : isLoading ? (
          <p className="flex h-full w-full items-center justify-center">
            불러오는 중...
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
  );
}
