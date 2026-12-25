import type { Metadata } from "next"
import { WorkList } from "@/components/work-list"

export const metadata: Metadata = {
  title: "Everything I've built",
  description: "All the software projects by Ayomide Olofinsawe, with the code on GitHub.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return <WorkList view="projects" />
}
