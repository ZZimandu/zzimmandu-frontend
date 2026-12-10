"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useAuth } from "@/app/contexts/auth-context";
import clsx from "clsx";

export default function LogInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user, loading, login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim() === "") {
      setErrorMsg("이메일을 입력해 주세요.");
      return;
    }
    if (password.trim() === "") {
      setErrorMsg("비밀번호를 입력해 주세요.");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("비밀번호는 최소 8자리여야 합니다.");
      return;
    }
    setErrorMsg("");
    setIsLoading(true);
    try {
      await login(email, password);
      router.push("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMsg(error.response?.data?.message ?? "오류가 발생했습니다.");
      } else {
        setErrorMsg("오류가 발생했습니다.");
      }
    }
    setIsLoading(false);
  };

  if (loading)
    return (
      <main className="mt-8 flex h-full w-full flex-col items-center">
        <p>불러오는 중...</p>
      </main>
    );

  if (user)
    return (
      <main className="mt-8 flex h-full w-full flex-col items-center">
        <p>이미 로그인된 상태입니다.</p>
      </main>
    );

  return (
    <main className="mt-8 h-fit w-sm">
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="flex w-full flex-col items-center justify-center gap-8 rounded-lg border border-taupe-300 p-8"
      >
        <h2 className="font-medium">로그인</h2>

        <label htmlFor="email" className="flex w-full flex-col text-sm">
          이메일
          <input
            disabled={isLoading}
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            className="w-full border-b border-taupe-300 py-2 text-base transition-colors focus:border-taupe-900 focus:outline-none disabled:cursor-not-allowed"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label htmlFor="password" className="flex w-full flex-col text-sm">
          비밀번호
          <input
            disabled={isLoading}
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            className="w-full border-b border-taupe-300 py-2 text-base transition-colors focus:border-taupe-900 focus:outline-none disabled:cursor-not-allowed"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button
          disabled={isLoading}
          className={clsx(
            "w-full rounded-lg border py-4 font-medium outline-taupe-400 transition-colors focus:outline-1",
            isLoading
              ? "cursor-not-allowed border-transparent bg-taupe-400 text-taupe-500 focus:outline-none"
              : "cursor-pointer border-taupe-300 bg-transparent hover:bg-taupe-300",
          )}
        >
          확인
        </button>

        {errorMsg && (
          <p className="w-full min-w-0 text-center text-sm font-medium wrap-anywhere text-red-700">
            {errorMsg}
          </p>
        )}
      </form>
    </main>
  );
}
