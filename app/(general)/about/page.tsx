import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "about page",
  description: "about description",
  keywords: ["about page", "marcelo", "información"],
};

export default function AboutPage() {
  return <span className="text-7xl">About</span>;
}
