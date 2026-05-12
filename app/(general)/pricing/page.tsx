import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "pricing page",
  description: "pricing description",
  keywords: ["pricing page", "marcelo", "información"],
};

export default function PricingPage() {
  return (
    <>
      <span className="text-7xl">Pricing</span>
    </>
  );
}
