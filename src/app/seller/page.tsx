"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SellerRoot() {
  const router = useRouter();
  useEffect(() => { router.replace("/seller/produkty"); }, [router]);
  return null;
}
