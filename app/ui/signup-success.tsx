"use client";
import { motion } from "motion/react";
import { useEffect } from "react";
import Link from "next/link";

export default function SignUpSuccess() {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex h-dvh w-dvw items-center justify-center bg-taupe-900/40"
    >
      <motion.div
        initial={{ scale: 0.8, y: 96 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0, y: 48 }}
        transition={{ type: "spring", duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
        className="mx-2 flex h-fit w-fit flex-col gap-8 rounded-lg border-2 border-taupe-200 bg-taupe-100 p-4 shadow-2xl shadow-taupe-300"
      >
        <p className="p-4 pb-0">회원가입을 완료했습니다.</p>
        <div className="flex w-full flex-1 justify-end">
          <Link
            href="/auth/login"
            className="flex cursor-pointer rounded-lg border border-taupe-200 px-3 py-2 text-sm font-medium transition-colors hover:bg-taupe-200"
          >
            확인
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
