"use client";
import Resources from "@/components/Resources";
import Speaking from "@/components/Speaking";
import { PageHeader } from "@/components/ui";
import type { ArticleItem, DownloadItem, EngagementItem, VideoItem } from "@/lib/library";

export default function ResourcesPage({ videos, engagements, articles, downloads }: { videos: VideoItem[]; engagements: EngagementItem[]; articles: ArticleItem[]; downloads: DownloadItem[] }) {
  return (
    <>
      <PageHeader crumb="Resources" eyebrow="Psychoeducation & resources" title={<>Understanding is <em className="text-gold-text">care</em>, too.</>}>Articles, videos and downloadable tools from Lisa, plus her speaking and conference work.</PageHeader>
      <Resources videos={videos} articles={articles} downloads={downloads} />
      <Speaking engagements={engagements} />
    </>
  );
}
