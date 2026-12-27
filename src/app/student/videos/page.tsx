import { PageTitle } from "@/components/ui";
import { VideoCards } from "@/components/videos/list";
import { VIDEO_TEXT as T } from "@/content/videos";
import { requireUser } from "@/lib/auth";
import { learnerVideos } from "@/lib/videos";

export const metadata = { title: T.title };

export default async function StudentVideos() {
  const user = await requireUser("student");
  const videos = await learnerVideos(user);
  return (
    <div className="space-y-6">
      <PageTitle title={T.title} />
      {videos.length ? <VideoCards videos={videos} /> : <p className="max-w-xl text-sm text-ink-600">{T.studentNone}</p>}
    </div>
  );
}
