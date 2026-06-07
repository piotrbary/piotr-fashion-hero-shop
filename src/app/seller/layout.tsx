"use client";
import { SellerSidebar } from "@/components/seller/sidebar";
import { SellerProvider } from "@/components/seller/seller-context";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <SellerProvider>
      <div className="min-h-screen bg-[#f8f7f5] flex">
        <SellerSidebar />
        <main className="flex-1 min-w-0 p-6 lg:p-8">{children}</main>
      </div>
    </SellerProvider>
  );
}
