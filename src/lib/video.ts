export type VideoProvider = "youtube" | "vimeo" | "file"
export type ParsedVideo = { provider: VideoProvider; embedUrl: string; thumb?: string }

const YT = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i
const VM = /vimeo\.com\/(?:video\/|channels\/[\w]+\/|groups\/[\w]+\/videos\/)?(\d{6,})/i

/** Turns a pasted YouTube, Vimeo or direct video link into something the site can play. */
export function parseVideoUrl(url?: string | null): ParsedVideo | null {
  if (!url) return null
  const u = url.trim()
  const yt = u.match(YT)
  if (yt) return { provider: "youtube", embedUrl: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1&autoplay=1`, thumb: `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` }
  const vm = u.match(VM)
  if (vm) return { provider: "vimeo", embedUrl: `https://player.vimeo.com/video/${vm[1]}?autoplay=1&dnt=1` }
  if (/^https?:\/\/.+\.(mp4|webm|mov)(\?.*)?$/i.test(u)) return { provider: "file", embedUrl: u }
  return null
}
