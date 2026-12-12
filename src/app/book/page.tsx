import { Suspense } from "react";
import type { Metadata } from "next";
import BookingFlow from "@/components/BookingFlow";

export const metadata: Metadata = { title: "Reserve", description: "Reserve a glamping suite at Vaana by the Fort." };

export default function BookPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <BookingFlow />
    </Suspense>
  );
}
