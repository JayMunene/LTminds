"use client";
import Resources from "@/components/Resources";
import Speaking from "@/components/Speaking";
import { PageHeader } from "@/components/ui";
import type { EngagementItem, VideoItem } from "@/lib/library";

export default function ResourcesPage({ videos, engagements }: { videos: VideoItem[]; engagements: EngagementItem[] }) {
  return (
    <>
      <PageHeader crumb="Resources" eyebrow="Psychoeducation & resources" title={<>Understanding is <em className="text-gold-text">care</em>, too.</>}>Videos and teaching from Lisa, plus her speaking and conference work.</PageHeader>
      <Resources videos={videos} />
      <Speaking engagements={engagements} />
    </>
  );
}
