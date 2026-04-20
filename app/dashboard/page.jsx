"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Template from "@/app/components/templates/template";

export default function Home() {
  const router = useRouter();

  return (
    <div>
      <Template>
        <div className="bg-gray-50 text-black w-full min-h-[92vh] h-full border-gray-700 flex items-center justify-center">
          <h1>Welcome, admin!</h1>
        </div>
      </Template>
    </div>
  );
}
