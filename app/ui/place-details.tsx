"use client";
import { useContext } from "react";
import { AuthContext } from "@/app/contexts/authcontext";
import Image from "next/image";

export default function PlaceDetails({ id }: { id: string }) {
  const auth = useContext(AuthContext);
  if (auth === null) throw new Error();
  const { token } = auth;

  if (!token) return <p>로그인 후에 사용할 수 있습니다.</p>;

  return (
    <>
      <div className="flex w-full flex-col items-center gap-8 px-2 md:flex-row md:items-start">
        <Image
          src="/placeholder.png"
          alt="image"
          height={192}
          width={192}
          className="rounded-lg border border-taupe-200"
        />
        <div className="flex flex-col items-center gap-2 md:items-start">
          <h2 className="text-center text-3xl font-bold md:text-start">
            카페카페카페카페카페카페카페카페카페카페카페
          </h2>
          <p className="text-center md:text-start">주소</p>
        </div>
      </div>
      <p>{id}</p>
    </>
  );
}
