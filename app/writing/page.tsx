import type { Metadata } from "next"
import { WorkList } from "@/components/work-list"

export const metadata: Metadata = {
  title: "Everything I've written",
  description: "All the guides and articles by Ayomide Olofinsawe, about servers, Node.js and AI.",
  alternates: { canonical: "/writing" },
}

export default function WritingPage() {
  return <WorkList view="writing" />
}
