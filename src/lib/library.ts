import { FUNCTION_URL, anonHeaders } from "@/lib/supabase"
import { parseVideoUrl } from "@/lib/video"

export type Photo = { url: string; alt: string; caption?: string }
export type VideoItem = {
  id: string; title: string; description?: string; category: string; categoryLabel: string
  date?: string; featured: boolean
  provider: "youtube" | "vimeo" | "file"; embedUrl: string; thumb?: string
}
export type EngagementItem = {
  id: string; name: string; organiser: string; date: string; location?: string; role?: string; topic?: string
  description?: string; photos: Photo[]; video?: VideoItem; link?: string
}
export type ArticleItem = { id: string; title: string; summary: string; body: string; cover?: string }
export type DownloadItem = { id: string; title: string; description: string; fileUrl: string }

/** Raw documents as stored by the Supabase edge function. */
export type RawVideo = {
  id: string; title: string; description: string; videoSource: "link" | "upload"; videoUrl: string; videoFileUrl: string
  thumbUrl: string; category: string; eventDate: string; featured: boolean; status: "draft" | "published"; createdAt: string; updatedAt: string
}
export type RawEngagement = {
  id: string; name: string; organiser: string; eventDate: string; location: string; role: string; topic: string; description: string
  photos: { url: string; caption: string }[]; videoId: string; link: string; status: "draft" | "published"; createdAt: string; updatedAt: string
  video?: RawVideo | null
}
export type RawArticle = { id: string; title: string; summary: string; body: string; coverUrl: string; status: "draft" | "published"; createdAt: string; updatedAt: string }
export type RawDownload = { id: string; title: string; description: string; fileUrl: string; status: "draft" | "published"; createdAt: string; updatedAt: string }

export const CATEGORY_LABELS: Record<string, string> = { talk: "Talk or keynote", interview: "Interview or podcast", teaching: "Teaching", event: "Event highlights", other: "Other" }
const fmtDate = (d?: string) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : undefined)

export function toVideoItem(v: RawVideo): VideoItem | null {
  const parsed = v.videoSource === "upload" ? (v.videoFileUrl ? { provider: "file" as const, embedUrl: v.videoFileUrl, thumb: undefined as string | undefined } : null) : parseVideoUrl(v.videoUrl)
  if (!parsed) return null
  return {
    id: v.id, title: v.title, description: v.description || undefined, category: v.category, categoryLabel: CATEGORY_LABELS[v.category] ?? "Other",
    date: fmtDate(v.eventDate), featured: v.featured, provider: parsed.provider, embedUrl: parsed.embedUrl, thumb: v.thumbUrl || parsed.thumb,
  }
}

export function toEngagementItem(e: RawEngagement): EngagementItem {
  return {
    id: e.id, name: e.name, organiser: e.organiser, date: fmtDate(e.eventDate) ?? "", location: e.location || undefined, role: e.role || undefined,
    topic: e.topic || undefined, description: e.description || undefined,
    photos: e.photos.map((p) => ({ url: p.url, alt: p.caption || e.name, caption: p.caption || undefined })),
    video: e.video ? toVideoItem(e.video) ?? undefined : undefined, link: e.link || undefined,
  }
}

export function toArticleItem(a: RawArticle): ArticleItem {
  return { id: a.id, title: a.title, summary: a.summary, body: a.body, cover: a.coverUrl || undefined }
}

export function toDownloadItem(d: RawDownload): DownloadItem {
  return { id: d.id, title: d.title, description: d.description, fileUrl: d.fileUrl }
}

/** Published library, read on the server and cached. The admin page refreshes it through /api/revalidate. */
export async function getLibrary(): Promise<{ videos: VideoItem[]; engagements: EngagementItem[]; articles: ArticleItem[]; downloads: DownloadItem[] }> {
  try {
    const res = await fetch(`${FUNCTION_URL}/public/library`, { headers: anonHeaders, next: { revalidate: 60, tags: ["library"] } })
    if (!res.ok) throw new Error(`library ${res.status}`)
    const data = (await res.json()) as { videos: RawVideo[]; engagements: RawEngagement[]; articles: RawArticle[]; downloads: RawDownload[] }
    const videos = data.videos.map(toVideoItem).filter((v): v is VideoItem => Boolean(v))
    return {
      videos: [...videos.filter((v) => v.featured), ...videos.filter((v) => !v.featured)],
      engagements: data.engagements.map(toEngagementItem),
      articles: (data.articles ?? []).map(toArticleItem),
      downloads: (data.downloads ?? []).map(toDownloadItem),
    }
  } catch (e) {
    console.error("Could not load the library", e)
    return { videos: [], engagements: [], articles: [], downloads: [] }
  }
}
