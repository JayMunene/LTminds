import type { Metadata } from "next"
import ResourcesPage from "@/views/ResourcesPage"
import { getLibrary } from "@/lib/library"

export const metadata: Metadata = {
  title: { absolute: "Resources & Speaking | LT Minds" },
  description: "Articles, downloadable guides, videos and speaking engagements from Lisa Tiampati, psychologist and founder of LT Minds in Nairobi.",
  alternates: { canonical: "/resources" },
}

// Static page, refreshed within a minute (or instantly when Lisa saves in the admin page).
export default async function Page() {
  const { videos, engagements, articles, downloads } = await getLibrary()
  return <ResourcesPage videos={videos} engagements={engagements} articles={articles} downloads={downloads} />
}
