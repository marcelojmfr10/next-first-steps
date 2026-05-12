import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "contact page",
  description: "contact description",
  keywords: ["contact page", "marcelo", "información"],
};

export default function ContactPage() {
  return (
    <>
      <span className="text-7xl">Contact</span>
    </>
  );
}
